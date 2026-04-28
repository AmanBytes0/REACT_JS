import { useState, useEffect } from "react"
import Rescomponent, { WithPromotedLabel } from "./Rescomponent"
import Shimmerui from "./Shimmerui";
import { Link } from "react-router-dom"
import useOnlineStatus from "./useOnlineStatus"

const Body = () => {
  const [reslist, setreslist] = useState([]);
  const [searchtext, setsearchtext] = useState("");
  const [allreslist, setallreslist] = useState([]);


  useEffect(() => {
    const fetchdata = async () => {
      let data = await fetch("https://fakestoreapiserver.reactbd.org/api/products");
      const jsondata = await data.json();
      setreslist(jsondata.data)
      setallreslist(jsondata.data);
    };
    fetchdata();
  }, []);
  const status = useOnlineStatus();
  if (status === false) {
    return <h1>Your are offline! Check your internet connection.</h1>
  }

  const ResPromotedCard = WithPromotedLabel(Rescomponent)

  return reslist.length == 0 ? <Shimmerui /> :
    (
      <>
        <div className="flex gap-2 items-center justify-center h-20">
          <div className="">
            <input className="mx-2 rounded-sm border px-2 text-lg" type="text" placeholder="Search here..." value={searchtext} onChange={(e) => {
              setsearchtext(e.target.value);
            }}>
            </input>
          </div>
          <div className="mx-2 rounded-sm border px-2">
            <button className="searchbtn" onClick={() => {

              const filtered = allreslist.filter((res) => (res.title.toLowerCase().includes(searchtext.toLowerCase())));
              setreslist(filtered);
              setsearchtext("");
            }}>search</button>
          </div>
          <button className="mx-2 rounded-sm border px-2" onClick={() => {
            setreslist(allreslist);
          }}>
            Reset Price
          </button>
          <button className="mx-2 rounded-sm border px-2" onClick={() => {

            const filtered = allreslist.filter((res) => res.price > 200);
            setreslist(filtered);

          }}>
            Price above Rs. 300
          </button>
          <button className="mx-2 rounded-sm border px-2" onClick={() => {

            const filtered = allreslist.filter((res) => res.price >= 300);
            setreslist(filtered)

          }}>Price above Rs. 500</button>
        </div>

        <div className="flex justify-center items-center flex-wrap gap-5" >
          {reslist.map((item) => (
            <Link key={item._id} to={"product/" + item._id}>
              {
                item.isNew ? <ResPromotedCard resdata={item} /> : <Rescomponent resdata={item} />
              }
            </Link>
          ))}
          {
            console.log(reslist)
          }
        </div>
      </>
    )
}
export default Body;  