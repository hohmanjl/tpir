import React, {cloneElement} from "react";

async function getData() {
  const url = "http://localhost:5173/api/items";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}

class AppInit extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {initialized: false, bidItems: []};
  }

  componentDidMount() {
    getData().then((data) => {
      this.setState({initialized: true, bidItems: data.items});
    });
  }

  render() {
    const {children} = this.props;
    const {initialized} = this.state;

    if (!initialized) {
      return <div>Loading...</div>;
    }

    return <div>{cloneElement(children, {appState: this.state})}</div>;
  }
}

export default AppInit;
