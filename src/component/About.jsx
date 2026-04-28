import Userclass from "./Userclass";
import React from "react";
// const About = () => {
//   return (
//     <div className="w-full flex border bg-blue-500 justify-center items-center h-90 mt-1">
//       <Userclass name={"Class based component"} />
//     </div>
//   )
// }
// export default About;
class About extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "hi",
    }
    console.log("Parent Constructor");
  }
  componentDidMount() {
    console.log("Parent component did mount");
  }
  componentWillUnmount() {
    console.log(" parent  component unmounted");
  }
  render() {
    return (
      <div>
        {console.log("Parent render")}
        <Userclass name={"Child class"} />
      </div>
    )
  }
}
export default About;