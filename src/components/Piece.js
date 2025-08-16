class Piece {
    constructor(color) {
        this.color = color;
    }

    render() {
        return (
            <div className={`piece ${this.color}`}>
                {/* Piece representation */}
            </div>
        );
    }
}

export default Piece;