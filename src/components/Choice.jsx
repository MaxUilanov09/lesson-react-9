import { Component } from "react";

class Choice extends Component {
    render() {
        return(
            <h1>Now: {this.props.selectedSticker}</h1>
        )
    }
}

export default Choice;