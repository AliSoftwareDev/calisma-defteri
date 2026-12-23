import { works as startData } from './data/works';
import WorkCard from './components/workCard';
import { useState } from 'react';
import WorkForm from './components/workForm';
import { useEffect } from 'react';
import "./App.css";

function App() {
  const [works, setWorks] = useState(() => {
    const saved = localStorage.getItem("works");
    return saved ? JSON.parse(saved) : startData;
  });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("")
 
useEffect(() => {
  localStorage.setItem("works", JSON.stringify(works));
}, [works]);

const updateWork = (name, artist, image, note) => {
  setWorks(
    works.map((work) => 
    work.id === editingId ? {...work, name, artist, image, note} : work
  )
  );
  setEditingId(null);
}

  const deleteWork = (id) => {
    setWorks(works.filter((work) => work.id !== id))
  }

  const addWork =(name, artist, image, note) => {
    const newWork = {id: crypto.randomUUID(), name, artist, image, note};
    setWorks([...works, newWork])
  }

  const startEdit = (id) => {
    setEditingId(id);
  }



  const editingWork = works.find((work) => work.id === editingId);

  const filteredWorks = works.filter((work) => 
  work.name.toLowerCase().includes(search.toLowerCase()) ||
  work.artist.toLowerCase().includes(search.toLowerCase())
  );

  return ( 
    <div className='container py-4'>
      <h1 className='mb-4'>ArtHist NoteBook</h1>
      <input className='form-control mb-4' value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search...' />
    <WorkForm onAdd={addWork} editingWork={editingWork} onUpdate={updateWork} />
    <div className='row g-3'>
    {filteredWorks.map((work) => (
      <div className='col-md-4' key={work.id}>
      <WorkCard name={work.name} artist={work.artist} id={work.id} image={work.image} note={work.note} onDelete={deleteWork} onEdit={startEdit} />
      </div>
    ))}  
    </div>
    </div>
  )
}

export default App
