import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: #000000;
    color: #ffffff;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  width: 300px;
`;

const Button = styled.button`
  margin-top: 10px;
  padding: 8px 18px;
  border: none;
  background: #ffffff;
  color: #000000;
  border-radius: 6px;
  cursor: pointer;
`;

export default function SuccessModal({ close }) {
  return (
    <Overlay>
      <Modal>
        <h3>✅ Mobile added successfully!</h3>

        <Button onClick={close}>OK</Button>
      </Modal>
    </Overlay>
  );
}