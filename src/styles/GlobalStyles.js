import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  body{
    margin:0;
    font-family:Arial, Helvetica, sans-serif;
    background:#020617;
    color:white;
  }

  button{
    cursor:pointer;
    border:none;
    padding:8px 14px;
    border-radius:6px;
  }

  table{
    width:100%;
    border-collapse:collapse;
  }

  th,td{
    padding:12px;
    border-bottom:1px solid #334155;
  }

  input{
    padding:8px;
    margin:8px 0;
    width:100%;
  }
`;

export default GlobalStyles;