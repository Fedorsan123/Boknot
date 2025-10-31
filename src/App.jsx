import { useState } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);

  const handleSave = () => {
    if (text.trim() === '') return;
    if (activeIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[activeIndex] = text;
      setNotes(updatedNotes);
      setActiveIndex(null);
    } else {
      setNotes([...notes, text]);
    }
    setText('');
  };

  const handleSelect = (index) => {
    setActiveIndex(index);
    setText(notes[index]);
  };

  return (
    <>
      <div className="left">
        <ul className="menu_list">
          {notes.map((note, index) => (
            <li
              key={index}
              className={`list_item ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleSelect(index)}
            >
              {note.length > 20 ? note.slice(0, 20) + '...' : note}
            </li>
          ))}
        </ul>
        <button className="save_btn" onClick={handleSave}>
          {activeIndex !== null ? 'Обновить запись' : 'Сохранить запись'}
        </button>
      </div>

      <textarea
        id="text_area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите текст..."
      />
    </>
  );
}

export default App;
