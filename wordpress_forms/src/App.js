import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddEmployeeDetails from './comp/AddEmployeeDetails';
import EmployeeDetails from './comp/EmployeeDetails';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<EmployeeDetails/>}/>
        <Route path='/add' element={<AddEmployeeDetails/>}/>
        </Routes>
        </BrowserRouter>
     </div>
  );
}

export default App;
