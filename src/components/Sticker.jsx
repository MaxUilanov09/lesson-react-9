import { Component } from "react";
import { Card, CardImg, CardTitle } from "./StickerList.styled";

const SelectColor = (bool) => bool ? 'pink' : 'beige';

class Sticker extends Component {
    render() {
        const {image, label, onSelect, selected} = this.props;
        return(
            <Card style={{backgroundColor: SelectColor(selected)}} onClick={() => onSelect(label)}>
                <CardImg src={image} alt={label}/>
                <CardTitle>{label}</CardTitle>
            </Card>
        )
    }
}

export default Sticker;