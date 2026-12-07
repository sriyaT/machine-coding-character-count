
import { useState } from "react";

const  App = () =>  {
  // TODO: Implement character counter with limit
  const[char, setChar] = useState(0);
  const MAX_CHARS = 200;
  
  const handleChange = (e) => {
    setChar(e.target.value.length);
  }

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Character Counter</h1>
      <textarea
        rows={5}
        style={{ width: '100%', padding: 8 }}
        placeholder="Start typing..."
        onChange = {handleChange}
      />
      <p>{char} / {MAX_CHARS}</p>
      {char >= 180 && <p style={{color:"red"}}>You can type maximum characters upto 200!!</p>}
    </div>
  );
}
export default App;