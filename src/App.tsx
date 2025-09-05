
import { Route, Routes } from "react-router-dom";
import Login from "./page/Login";
import TaskPage from "./page/Task";

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/task" element={<TaskPage />} />
      </Routes>
    </>
  );
}

export default App;
