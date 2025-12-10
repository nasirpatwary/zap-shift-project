import toast from "react-hot-toast";
const toastifyNotification = (updateRole, mutateAsync) => {
  toast((t) => (
    <div className="space-y-4 text-gray-900 dark:text-gray-600">
      <p>Are you sure you want to delete?</p>
      <div className="flex justify-end gap-4">
        <button
          className="border duration-500 border-green-600 cursor-pointer px-4 py-1 rounded font-semibold text-green-600 dark:text-green-400 dark:border-green-400"
          onClick={async () => {
            toast.dismiss(t.id);
            await mutateAsync(updateRole);
          }}
        >
          Yes
        </button>
        <button
          onClick={() => toast.dismiss(t.id)}
          className="border duration-500 border-red-600 cursor-pointer px-4 py-1 rounded font-semibold text-red-600 dark:text-red-400 dark:border-red-400"
        >
          No
        </button>
      </div>
    </div>
  ));
};

export default toastifyNotification