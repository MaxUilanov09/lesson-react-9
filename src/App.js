import { Component } from "react";
import StickerList from "./components/StickerList";
import stickers from "./stickers.json";
import Choice from "./components/Choice";
import { ClearButton } from "./components/StickerList.styled";

class App extends Component {
    state = {
        labelSticker: ''
    };

    chooseSticker = (label) => {
        this.setState({
            labelSticker: label
        });
    }

    clearSticker = () => {
        console.log('test');
        this.setState({
            labelSticker: ''
        });
    }

    render() {
        return (
            <div className="App">
                <Choice selectedSticker={this.state.labelSticker}/>
                <StickerList selectedSticker={this.state.labelSticker} stickers={stickers} onSelect={this.chooseSticker}/>
                <ClearButton disabled={this.state.labelSticker.length === 0} style={{backgroundColor: (this.state.labelSticker.length === 0 ? 'pink' : '#f5f5b4'), color: 'black'}} onClick={this.clearSticker}>Clear</ClearButton>
            </div>
        );
    }
}

export default App;
