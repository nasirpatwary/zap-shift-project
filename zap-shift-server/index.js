const express = require("express");
const app = express();
const cors = require("cors");
const crypto = require("crypto");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const stripe = require("stripe")(process.env.STRIPE_SK_TEST);
const port = process.env.PORT || 5000;

const admin = require("firebase-admin");
const { count } = require("console");
const decoded = Buffer.from(process.env.FB_SERVICE_KEY, "base64").toString(
  "utf8"
);

const serviceAccount = JSON.parse(decoded);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const generateTrackingId = () => {
  const prefix = "PRCL";
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomHex = crypto.randomBytes(3).toString("hex").toUpperCase();
  // 3 bytes → 6 hex characters
  return `${prefix}-${date}-${randomHex}`;
};

// middleware
app.use(express.json());
app.use(cors());

const client = new MongoClient(process.env.URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// API MIDDLEWARE VerifyFBToken
const verifyFBToken = async (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization)
    return res.status(401).send({ message: "unauthorized access" });
  try {
    const token = authorization.split(" ")[1];
    // console.log("token ------->", token);
    const decoded = await admin.auth().verifyIdToken(token);
    // console.log("decoded ------->", decoded);
    req.token_email = decoded.email;
    next();
  } catch (error) {
    return res.status(401).send({ message: "unauthorized access" });
  }
};

async function run() {
  try {
    const db = client.db("zap-shift-db");
    const userCollection = db.collection("users");
    const parcelCollection = db.collection("parcel");
    const paymentCollection = db.collection("payments");
    const riderCollection = db.collection("riders");
    const trackingCollection = db.collection("trackings");

    // logTracking function
    const logTracking = async (trackingId, status) => {
      const log = {
        trackingId,
        status,
        details: status.replace(/[-_]/g, " "),
        // Bonus: প্রথম অক্ষর বড় হাতের করতে চাইলে:
        // .replace(/\b\w/g, (char) => char.toUpperCase()),
        createdAt: new Date(),
      };
      const result = await trackingCollection.insertOne(log);
      return result;
    };
    // verifyAdmin setup
    const verifyAdmin = async (req, res, next) => {
      const email = req.token_email;
      const query = { email };
      const user = await userCollection.findOne(query);
      if (!user || user.role !== "admin")
        return res.status(403).send({ message: "forbidden access" });
      next();
    };
    // verifyRider setup
    const verifyRider = async (req, res, next) => {
      const email = req.token_email;
      const query = { email };
      const user = await userCollection.findOne(query);
      if (!user || user.role !== "rider")
        return res.status(403).send({ message: "forbidden access" });
      next();
    };

    // await client.connect();

    // userCollection
    app.post("/users", async (req, res) => {
      const users = req.body;
      const { email } = users;
      const query = { email: email };
      const existUser = await userCollection.findOne(query);
      if (existUser)
        return res.send({ messae: "already exist user", insertedId: null });
      const result = await userCollection.insertOne({
        ...users,
        role: "user",
        createdAt: new Date(),
      });
      res.send(result);
    });
    app.get("/users/:email", verifyFBToken, async (req, res) => {
      const { email } = req?.params;
      const { search } = req.query;
      const filter = { email: { $ne: email } };
      const query = { ...filter };
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ];
      }
      const result = await userCollection
        .find(query)
        .sort({ createdAt: -1 })
        .limit(8)
        .toArray();
      res.send(result);
    });

    app.get("/users/:email/role", async (req, res) => {
      const { email } = req.params;
      const query = { email };
      const user = await userCollection.findOne(query);
      if (!user)
        return res.send({ message: "No account exists for this email" });
      res.send({ role: user.role || "user" });
    });
    app.patch(
      "/users/:id/role",
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        const { role } = req.body;
        const { id } = req.params;
        const query = { _id: new ObjectId(id) };

        const result = await userCollection.findOneAndUpdate(
          query,
          { $set: { role } },
          { returnDocument: "after" }
        );
        res.send(result);
      }
    );
    // parcelCollection
    app.get("/parcels", async (req, res) => {
      const { email, deliveryStatus } = req.query;
      const query = {};
      if (email) {
        query.senderEmail = email;
      }
      if (deliveryStatus) {
        query.deliveryStatus = deliveryStatus;
      }
      const options = { sort: { createdAt: -1 } };
      const result = await parcelCollection.find(query, options).toArray();
      res.send(result);
    });
    app.get("/parcels/rider", async (req, res) => {
      const { riderEmail, deliveryStatus } = req.query;
      const query = {};
      if (riderEmail) {
        query.riderEmail = riderEmail;
      }
      if (deliveryStatus !== "parcel_delivered") {
        // query.deliveryStatus = { $in: ["driver_assigned", "driver_arriving"] };
        query.deliveryStatus = { $nin: ["parcel_delivered"] };
      } else {
        query.deliveryStatus = deliveryStatus;
      }
      const result = await parcelCollection.find(query).toArray();
      res.send(result);
    });

    // parcels aggregation pipeline
    app.get("/parcels/delivery-status/stats", async (req, res) => {
      const results = await parcelCollection
        .aggregate([
          { $group: { _id: "$deliveryStatus", count: { $sum: 1 } } },
          { $project: { status: "$_id", count: 1, _id: 0 } },
        ])
        .toArray();
      res.send(results);
    });

    app.get("/parcels/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await parcelCollection.findOne(query);
      res.send(result);
    });
    app.post("/parcels", async (req, res) => {
      const cursor = req.body;
      const trackingId = generateTrackingId();
      const result = await parcelCollection.insertOne({
        ...cursor,
        createdAt: new Date(),
        trackingId,
      });
      logTracking(trackingId, "parcel_created");
      res.send(result);
    });
    app.patch("/parcels/:id/assign", async (req, res) => {
      const { id } = req.params;
      const { riderId, riderEmail, riderName, trackingId } = req.body;
      const query = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          riderName,
          riderId,
          riderEmail,
          deliveryStatus: "driver_assigned",
        },
      };
      await parcelCollection.updateOne(query, updateDoc);
      // update rider information
      const riderQuery = { _id: new ObjectId(riderId) };
      const riderUpdate = {
        $set: { workStatus: "in_delivery" },
      };
      const riderResult = await riderCollection.updateOne(
        riderQuery,
        riderUpdate
      );
      // log trackingId
      logTracking(trackingId, "driver_assigned");
      res.send(riderResult);
    });
    app.patch("/parcels/:id/status", async (req, res) => {
      const { deliveryStatus, riderId, trackingId } = req.body;
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await parcelCollection.findOneAndUpdate(
        query,
        { $set: { deliveryStatus } },
        { returnDocument: "after" }
      );
      if (deliveryStatus === "parcel_delivered") {
        const riderQuery = { _id: new ObjectId(riderId) };
        const riderUpdateDoc = {
          $set: { workStatus: "available" },
        };
        await riderCollection.updateOne(riderQuery, riderUpdateDoc);
      }

      // no proper use off yet
      if (deliveryStatus === "pending_pickup") {
        const riderQuery = { _id: new ObjectId(riderId) };
        const updatedRiderRole = {
          $set: { role: "user" },
        };
        await riderCollection.updateOne(riderQuery, updatedRiderRole);
      }
      // log trackingId
      logTracking(trackingId, deliveryStatus);
      res.send({ deliveryStatus: result.deliveryStatus });
    });

    app.delete("/parcels/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await parcelCollection.deleteOne(query);
      res.send(result);
    });

    // paymentCollection PAYMENT POST
    // app.post("/create-checkout-session", async (req, res) => {
    //   try {
    //     const paymentInfo = req.body;
    //     const amount = parseInt(paymentInfo.cost) * 100
    //     const session = await stripe.checkout.sessions.create({
    //       line_items: [
    //         {
    //           price_data: {
    //             currency: "usd",
    //             unit_amount: amount, // 15 USD
    //             product_data: {
    //               name: paymentInfo.parcelName || "Payment",
    //             },
    //           },
    //           quantity: 1,
    //         },
    //       ],
    //       customer_email: paymentInfo.senderEmail,
    //       mode: "payment",
    //       metadata: {
    //         parcelId: paymentInfo.parcelId,
    //       },
    //       success_url: `${process.env.DOMAIN_URL}/dashboard/payment-success`,
    //       cancel_url: `${process.env.DOMAIN_URL}/dashboard/payment-cancelled`,
    //     });

    //     console.log(session);
    //     res.send({ url: session.url });
    //   } catch (err) {
    //     console.error(err);
    //     res.status(500).send({ error: err.message });
    //   }
    // });
    app.post("/create-checkout-session", async (req, res) => {
      const paymentInfo = req.body;
      const amount = parseInt(paymentInfo.cost) * 100;
      const session = await stripe.checkout.sessions.create({
        line_items: [
          {
            price_data: {
              currency: "usd",
              unit_amount: amount,
              product_data: {
                name: `Please pay for: ${paymentInfo.parcelName}`,
              },
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        metadata: {
          parcelId: paymentInfo.parcelId,
          parcelName: paymentInfo.parcelName,
          trackingId: paymentInfo.trackingId,
        },
        customer_email: paymentInfo.senderEmail,
        success_url: `${process.env.DOMAIN_URL}/dashboard/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.DOMAIN_URL}/dashboard/payment-cancelled`,
      });

      res.send({ url: session.url });
    });
    // PAYMENT PATCH
    app.patch("/payment-success", async (req, res) => {
      const sessionId = req.query.session_id;
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      const transactionId = session.payment_intent;
      // const query = { transactionId: transactionId };
      const query = { transactionId };
      const paymentExist = await paymentCollection.findOne(query);
      if (paymentExist)
        return res.send({
          message: "already exist",
          transactionId,
          trackingId: paymentExist.trackingId,
        });

      const trackingId = session.metadata.trackingId;
      if (session.payment_status === "paid") {
        const id = session.metadata.parcelId;
        const query = { _id: new ObjectId(id) };
        const update = {
          $set: {
            paymentStatus: "paid",
            deliveryStatus: "pending_pickup",
          },
        };
        const result = await parcelCollection.updateOne(query, update);
        const payment = {
          amount: session.amount_total / 100,
          currency: session.currency,
          customerEmail: session.customer_email,
          parcelId: session.metadata.parcelId,
          transactionId,
          paymentStatus: session.payment_status,
          paidAt: new Date(),
          trackingId,
        };
        const resultPayment = await paymentCollection.insertOne(payment);
        logTracking(trackingId, "parcels_paid");
        return res.send({
          success: true,
          trackingId,
          transactionId,
          modifyParcel: result,
          paymentInfo: resultPayment,
        });
      }
      return res.send({ success: false });
    });

    // PAYMENT API
    app.get("/payments", verifyFBToken, async (req, res) => {
      const { email } = req.query;
      const query = {};
      if (email) {
        query.customerEmail = email;
        if (email !== req.token_email)
          return res.status(403).send({ message: "forbidden access" });
      }
      const result = await paymentCollection
        .find(query)
        .sort({ paidAt: 1 })
        .toArray();
      res.send(result);
    });
    // riderCollection
    app.get("/riders", async (req, res) => {
      const { status, workStatus, district } = req.query;
      const query = {};
      if (status) {
        query.status = status;
      }
      if (workStatus) {
        query.workStatus = workStatus;
      }
      if (district) {
        query.district = district;
      }
      const result = await riderCollection.find(query).toArray();
      res.send(result);
    });
    // riders aggregation pipeline
    app.get("/riders/delivery-per-day", async (req, res) => {
      const { email } = req.query;
      const result = await parcelCollection
        .aggregate([
          {
            $match: {
              riderEmail: email,
              deliveryStatus: "parcel_delivered",
            },
          },
          {
            $lookup: {
              from: "trackings",
              localField: "trackingId",
              foreignField: "trackingId",
              as: "parcel_trackings",
            },
          },
          {
            $unwind: "$parcel_trackings",
          },
          {
            $match: { "parcel_trackings.status": "parcel_delivered" },
          },
          {
            $addFields: {
              deliveryDay: {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$parcel_trackings.createdAt"
                },
              },
            },
          },
          {
            $group: {
              _id: "$deliveryDay",
              deliveredCount: {$sum: 1}
            },
          },
        ])
        .toArray();
      res.send(result);
    });
    app.post("/riders", async (req, res) => {
      const rider = req.body;
      const result = await riderCollection.insertOne({
        ...rider,
        status: "pending",
        createdAt: new Date(),
      });
      res.send(result);
    });
    app.patch(
      "/riders/:id/approved",
      verifyFBToken,
      verifyAdmin,
      async (req, res) => {
        const { status, email } = req.body;
        const { id } = req.params;
        const query = { _id: new ObjectId(id) };

        const updateFields = {
          status,
          ...(status === "approved" && { workStatus: "available" }),
        };
        const updatedRider = await riderCollection.findOneAndUpdate(
          query,
          { $set: updateFields },
          { returnDocument: "after" }
        );
        if (status === "approved") {
          const query = { email };
          const updateRole = {
            $set: { role: "rider" },
          };
          await userCollection.updateOne(query, updateRole);
        }
        res.send({ status: updatedRider.status });
      }
    );

    app.delete("/riders/:id", async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await riderCollection.deleteOne(query);
      res.send(result);
    });

    // trackingCollection

    app.get("/trackings/:trackingId/logs", async (req, res) => {
      const { trackingId } = req.params;
      const query = { trackingId };
      const result = await trackingCollection.find(query).toArray();
      res.send(result);
    });
    // project deploy before comment out
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("zapting shifting World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
