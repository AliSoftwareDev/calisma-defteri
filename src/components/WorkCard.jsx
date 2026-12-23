

function WorkCard({id, name, artist, image, note, onDelete, onEdit}) {
    return (
        <div className="card h-100">
             {image && <img src={image} alt={name} className="card-img-top" />} 
            <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <p className="card-text text-muted">{artist}</p>
            <p className="card-text text-muted">{note}</p>
            </div>
            <div className="card-footer d-flex gap-3">
            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(id)}>Delete</button>
            <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(id)}>Edit</button>
            </div> 
        </div>
    )
}

export default WorkCard;
