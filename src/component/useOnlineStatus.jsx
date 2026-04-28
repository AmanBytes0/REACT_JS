import { useEffect, useState } from "react"

const useOnlineStatus = () => {
  const [OnlineStatus, setOnineStatus] = useState(true);
  useEffect(() => {
    window.addEventListener("offline", () => {
      setOnineStatus(false);
    })
    window.addEventListener("online", () => {
      setOnineStatus(true);
    })
  }, [OnlineStatus])
  return OnlineStatus;
}
export default useOnlineStatus;