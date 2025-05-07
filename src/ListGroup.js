import './App.css'
function ListGroup() {
    const Items=['Newyork','Tokyo','London','Sunfrancisco','Kigali']
    return(
        <div>
            <h1>Cities</h1>
            <ul>
                {Items.map((Item)=><li key={Item}>{Item}</li>)}
            </ul>
        </div>
    )
    
}
export default ListGroup