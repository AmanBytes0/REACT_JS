const Rescomponent = ({ resdata }) => {
  const { title, image } = resdata;
  return (
    <div className="flex flex-col items-center border rounded-xl shadow-md p-4 w-58 bg-gray-300 cursor-pointer transition duration-300 h-50">
      <img
        src={image}
        alt={title}
        className="w-full h-30 object-cover rounded-lg"
      />
      <h3 className="text-sm font-semibold mt-3 text-center">
        {title}
      </h3>
    </div>
  );
};

export const WithPromotedLabel = (Rescomponent) => {
  return (props) => {
    return (<>
      <label className="border bg-blue-300 rounded-sm absolute text-sm px-2">New</label>
      <Rescomponent {...props} />
    </>
    );
  };
};

export default Rescomponent;