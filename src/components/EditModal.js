import { useState } from "react";
import styled from "styled-components";
import { updateMobile } from "../services/api";

const Overlay = styled.div`
  position: fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background: rgba(0,0,0,0.7);
  display:flex;
  justify-content:center;
  align-items:center;
`;

const Modal = styled.div`
  background:#020617;
  padding:25px;
  border-radius:10px;
  width:400px;
  color:white;
`;

export default function EditModal({ data, close, refresh }) {

  const details = data.data || {};

  const [name, setName] = useState(data.name);
  const [price, setPrice] = useState(details.price || "");
  const [cpu, setCpu] = useState(details["CPU model"] || "");
  const [year, setYear] = useState(details.year || "");
  const [model, setModel] = useState(details.model || "");

  const handleUpdate = async () => {
  try {

    const res = await updateMobile(data.id, {
      name,
      data: {
        price,
        year,
        "CPU model": cpu,
        model
      }
    });

    // ✅ SUCCESS MESSAGE FROM API
    alert("Updated successfully: " + res.data.name);

    refresh();
    close();

  } catch (err) {

    // ✅ DYNAMIC ERROR MESSAGE FROM API
    const message =
      err.response?.data?.error ||
      err.response?.data?.message ||
      err.message;

    alert("Update failed: " + message);
  }
};

  return (
    <Overlay>
      <Modal>
        <h2>Edit Mobile</h2>

        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" />
        <input value={cpu} onChange={e=>setCpu(e.target.value)} placeholder="CPU Model" />
        <input value={year} onChange={e=>setYear(e.target.value)} placeholder="Year" />
        <input value={model} onChange={e=>setModel(e.target.value)} placeholder="Model" />

        <br /><br />

        <button onClick={handleUpdate}>Save</button>
        <button onClick={close}>Cancel</button>
      </Modal>
    </Overlay>
  );
}