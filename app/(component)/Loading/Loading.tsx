import { PiSpinnerLight } from "react-icons/pi";

const Loading = () => {
  return (
    <div className="my-5">
      <PiSpinnerLight className="animate-spin text-3xl mx-auto" />
    </div>
  );
};

export default Loading;
