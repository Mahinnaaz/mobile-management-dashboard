import { useEffect, useState } from "react";
import styled from "styled-components";
import { getMobiles } from "../services/api";
import ViewModal from "../components/ViewModal";
import EditModal from "../components/EditModal";
import AddModal from "../components/AddModal";
import SuccessModal from "../components/SuccessModal";

const Container = styled.div`
  padding:40px;
`;

const TableWrapper = styled.div`
  max-height:500px;
  overflow-y:auto;
  border:1px solid #334155;
`;

const Button = styled.button`
  background:#22c55e;
  color:white;
  margin-right:6px;
`;

export default function MobileList(){

  const [mobiles,setMobiles]=useState([]);
  const [viewData,setViewData]=useState(null);
  const [editData,setEditData]=useState(null);
  const [showAdd, setShowAdd] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);

const fetchMobiles = async () => {
  const local = localStorage.getItem("mobiles");

  if (local) {
    setMobiles(JSON.parse(local));
    return;
  }

  const res = await getMobiles();
  setMobiles(res.data);

  localStorage.setItem(
    "mobiles",
    JSON.stringify(res.data)
  );
};

const handleSuccess = () => {
  setShowSuccess(true);
};

  useEffect(()=>{
    fetchMobiles();
  },[]);

  return(
    <>
    <Container>

      <h2>Mobile List</h2>

        <Button onClick={() => setShowAdd(true)}
            >Add Mobile
            </Button>

      <TableWrapper>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(mobiles) &&
             mobiles.map((m, index) => (
              <tr key={m.id}>
                <td>{index + 1}</td>
                <td>{m.name}</td>

                <td>
                  <Button onClick={()=>setViewData(m)}>
                    View
                  </Button>

                  <Button onClick={()=>setEditData(m)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrapper>

      {viewData && (
        <ViewModal
          data={viewData}
          close={()=>setViewData(null)}
        />
      )}

      {editData && (
        <EditModal
          data={editData}
          close={()=>setEditData(null)}
          refresh={fetchMobiles}
        />
      )}

      {showAdd && (
        <AddModal
          close={() => setShowAdd(false)}
          refresh={fetchMobiles}
           onSuccess={handleSuccess}
        />
      )}

      {showSuccess && (
        <SuccessModal
          close={() => setShowSuccess(false)}
        />
      )}

    </Container>

    </>
  );
}