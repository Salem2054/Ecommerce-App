import { Hourglass } from "react-loader-spinner";

function Spinner() {
  return (
    <>
      <div className="h-screen flex justify-center items-center">
        <Hourglass
          visible={true}
          height="100"
          width="100"
          ariaLabel="hourglass-loading"
          wrapperStyle={{}}
          wrapperClass=""
          colors={["#306cce", "#72a1ed"]}
        />
      </div>
    </>
  );
}

export default Spinner;
