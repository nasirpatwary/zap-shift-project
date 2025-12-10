import logo from "../../assets/reviewQuote.png";
const Testimonials = ({reviews}) => {
    const { review, userName, user_photoURL, user_email } = reviews;
  return (
    <div className="card bg-base-100 card-md shadow-sm">
      <div className="card-body">
        <img className="size-8" src={logo} alt="" />
        <p>{review}</p>
        <hr className="border border-secondary border-dashed" />
        <div className="mt-4 flex gap-6">
          <img className="size-10 rounded-full" src={user_photoURL} alt="" />
          <div>
            <h2 className="card-title">{userName}</h2>
            <p>{user_email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials