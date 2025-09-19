export default function Log({turns}) {
    return <ol id="log">
        {turns.map(({square, player}) => {
            return <li key={`${square.row}${square.col}`}>{player} moves at row : {square.row}, {square.col}</li>
        })}
    </ol>
}