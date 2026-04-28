import React from 'react';
class Userclass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      count2: 1,
    }
    console.log(" child constructor");
  }
  componentDidMount() {
    console.log(" child component did mount");
  }
  componentWillUnmount() {
    console.log(" child  component unmounted");
  }
  render() {
    return (
      <div className="border mx-10 px-10" >
        {console.log(" child render")}
        <h2>{this.props.name}</h2>

        <h2>Count : {this.state.count}</h2>
        <h2>Count2 : {this.state.count2}</h2>
        <button onClick={() => {
          this.setState({
            count: this.state.count + 1,
          })
        }} className='border'>Click Me</button>

      </div>
    )
  }
}
export default Userclass;