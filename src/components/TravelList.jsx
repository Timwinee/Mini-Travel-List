import Form from "./Form";
import TravelItem from "./TravelItem.jsx";
import { useState } from "react";

export default function TravelList() {
  const [isForm, setIsForm] = useState(false);
  const [destination, setDestination] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleAddDestination = (newDestination) => {
    setDestination((prev) => [...prev, newDestination]);
  };

  const handleSelected = (index) => {
    setSelectedItems((prev) => {
      // console.log(prev);
      return prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index];
    });
  };

  const handleDelete = (index) => {
    setDestination((prev) => {
      console.log(prev);
      return prev.filter((_, idx) => {
        console.log(_);
        return idx !== index;
      });
    });
  };

  // console.log(selectedItems)
  const selectAll = () => {
    if (selectedItems.length === destination.length) {
      setSelectedItems([]);
      console.log(selectedItems);
    } else {
      setSelectedItems(destination.map((_, idx) => idx));
      console.log(destination);
    }
  };

  const deleteSelectedItems = ()=>{
    setDestination((prev) => prev.filter((_, idx) => !selectedItems.includes(idx)))
    setSelectedItems([])
  }

  return (
    <div>
      <div className="card">
        <h2 className="card-title">Add new destination</h2>
        {!isForm ? (
          <button className="btn" onClick={() => setIsForm(true)}>
            Add destination
          </button>
        ) : (
          <Form
            onCancel={() => setIsForm(false)}
            onAdd={handleAddDestination}
          />
        )}
      </div>

      <div className="card">
        <div className="list-header">
          <h2 className="card-title">My destinations({destination.length})</h2>
          <div className="select-tools">
            <label className="checkbox-label">
              <input type="checkbox" onChange={selectAll} 
              checked={selectedItems.length === destination.length &&
                destination.length > 0
              } />
              Select all
            </label>
            <button className="btn btn-red" onClick={deleteSelectedItems}>Delete selected ({selectedItems.length})</button>
          </div>
        </div>
        {destination.map((destination, index) => (
          <TravelItem
            key={index}
            {...destination}
            onSelected={() => handleSelected(index)}
            isSelected={selectedItems.includes(index)}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </div>
    </div>
  );
}
