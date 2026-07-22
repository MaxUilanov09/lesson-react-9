import { Component } from "react";
import Sticker from "./Sticker";
import { CardList } from "./StickerList.styled";

class StickerList extends Component {
    render() {
        const {stickers, onSelect, selectedSticker} = this.props;
        return(
            <CardList>
                {stickers.map(x => <Sticker selected={selectedSticker === x.label} key={x.label} image={x.img} label={x.label} onSelect={onSelect}/>)}
            </CardList>
        )
    }
}

export default StickerList;