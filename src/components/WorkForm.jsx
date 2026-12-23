import {useEffect, useState} from "react";

function WorkForm({onAdd, editingWork, onUpdate}) {
    const [name, setName] = useState("");
    const [artist, setArtist] = useState("");
    const [image, setImage] = useState("");
    const [note, setNote] = useState("");
    


    useEffect(() => {
        if(editingWork) {
            setName(editingWork.name);
            setArtist(editingWork.artist);
            setImage(editingWork.image || "");
            setNote(editingWork.note || "");
        }
    }, [editingWork]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!name.trim() || !artist.trim()) {
            alert("Please, Can you enter the piece name and artist");
            return;
        }
       if(editingWork) {
        onUpdate(name, artist, image, note)
       } else {
        onAdd(name, artist, image, note)
    }
    setName("");
    setArtist("");
    setImage("");
    setNote("");
    }


    return (
        <form className="row g-2 mb-4" onSubmit={handleSubmit}>
            <div className="col-md-6">
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Piece Name" />
            </div>
            <div className="col-md-6">
            <input className="form-control" value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist Name" />
            </div>
            <div className="col-md-12">
            <input className="form-control" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Add photo" />
            </div>
            <div className="col-md-12">
            <textarea className="form-control" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note" />
            </div>
            <div className="col-12, w-100">
            <button className="btn btn-primary w-75" type="submit">{editingWork ? "Save" : "Add"}</button>
            </div>
        </form>
    )
};

export default WorkForm;