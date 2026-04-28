import { useState, useEffect } from "react";
const useProductinfo = (pid) => {
  const [productinfo, setproductinfo] = useState(null);
  useEffect(() => {
    const product = async () => {
      const data = await fetch("https://fakestoreapiserver.reactbd.org/api/products/" + pid);
      const json = await data.json();
      setproductinfo(json);

    };
    product();
  }, [pid])

  return productinfo;
}
export default useProductinfo;