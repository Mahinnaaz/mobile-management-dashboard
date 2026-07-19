import styled from "styled-components";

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

export default function ViewModal({ data, close }) {

  const details = data.data || {};
console.log("ViewModal data:", data);
  return (
    <Overlay>
      <Modal>
        <h2>Mobile Details</h2>

        <p><b>Name:</b> {data.name}</p>
        <p><b>Price:</b> {details.price}</p>
        <p><b>CPU Model:</b> {details["CPU model"]}</p>
        <p><b>Year:</b> {details.year}</p>

        <button onClick={close}>Close</button>
      </Modal>
    </Overlay>
  );
}