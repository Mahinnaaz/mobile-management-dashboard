import { useState } from "react";
import styled from "styled-components";
import { addMobile } from "../services/api";

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display:flex;
  justify-content:center;
  align-items:center;
`;

const Modal = styled.div`
  background:#020617;
  padding:25px;
  border-radius:10px;
  width:320px;
  color:#ffffff;
`;

const Input = styled.input`
  width:100%;
  margin:8px 0;
  padding:8px;
`;

const Button = styled.button`
  margin-top:10px;
  margin-right:6px;
  padding:8px 12px;
  border:none;
  background:#22c55e;
  color:white;
  cursor:pointer;
`;

export default function AddModal({ close, refresh, onSuccess }) {

  // ✅ STATES (THIS WAS MISSING)
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cpu, setCpu] = useState("");
  const [year, setYear] = useState("");
  const [model, setModel] = useState("");

  // ✅ ADD MOBILE
const handleAdd = async () => {
  if (!name) {
    alert("Enter mobile name");
    return;
  }

  try {
    const res = await addMobile({
      name,
      data: {
        price,
        year,
        "CPU model": cpu,
        model
      }
    });

    // Get existing mobiles
    const existing =
      JSON.parse(localStorage.getItem("mobiles")) || [];

    // Add newly created mobile
    existing.push(res.data);

    // Save updated list
    localStorage.setItem(
      "mobiles",
      JSON.stringify(existing)
    );

    refresh();
    close();
    onSuccess();

  } catch (error) {
    console.log(error);
    alert("Failed to add mobile");
  }
};

  return (
    <Overlay>
      <Modal>
        <h3>Add Mobile</h3>

        <Input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <Input
          placeholder="Price"
          value={price}
          onChange={(e)=>setPrice(e.target.value)}
        />

        <Input
          placeholder="CPU Model"
          value={cpu}
          onChange={(e)=>setCpu(e.target.value)}
        />

        <Input
          placeholder="Year"
          value={year}
          onChange={(e)=>setYear(e.target.value)}
        />

        <Input
          placeholder="Model"
          value={model}
          onChange={(e)=>setModel(e.target.value)}
        />

        <div>
          <Button onClick={handleAdd}>Save</Button>
          <Button onClick={close}>Cancel</Button>
        </div>

      </Modal>
    </Overlay>
  );
}