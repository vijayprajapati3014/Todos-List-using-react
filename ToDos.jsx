import React, { useState } from 'react'

const Todos = () => {
  const [initial, setInitial] = useState("");
  const [data, setData] = useState([]);

  const getInputs = (event) => {
    setInitial(event.target.value);
  };

  const getData = () => {
    if (initial === "") {
      alert("Please Enter Task !");
    } else {
      setData([...data, initial]);
      setInitial("");
    }
  };

  const deleteItem = (index) => {
    const filterData = data.filter((_, id) => id !== index);
    setData(filterData);
  };

  return (
    <>
      <div className='container'>
        <h1>To Do List</h1>
        <div className='taskInput'>
          <input
            type='text'
            placeholder='Enter Your Task'
            value={initial}
            onChange={getInputs}
          />
          <button onClick={getData}>Add</button>
        </div>

        {data.map((curVal, index) => (
          <div key={index} className='taskData'>
            <p>{curVal}</p>
            {/* ✅ Trash icon */}
            <i
              className="fa-solid fa-trash"
              id="deleteIcon"
              onClick={() => deleteItem(index)}
              style={{ color: "red", cursor: "pointer", marginLeft: "10px" }}
            ></i>
          </div>
        ))}
      </div>
    </>
  );
};

export default Todos;
