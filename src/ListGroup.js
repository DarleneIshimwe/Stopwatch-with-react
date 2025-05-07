function ListGroup() {
    const Items=['Newyork','Tokyo','London','Sunfrancisco','Kigali']
    return(
        <div>
            <ul>
                {Items.map((Item)=><li key={Item}>{Item}</li>)}
            </ul>
        </div>
    )
    
}
export default ListGroup