import { useState } from "react";
import "./App.css";
import EmployeeList from "./components/EmployeeList";
import EmployeeRegForm from "./components/EmployeeRegForm";
import type { Employee } from "./types";
import ViewEmployee from "./components/ViewEmployee";

function App() {
  const [employeeList, setEmployeeList] = useState<Employee[]>([]);
  const [open, setOpen] = useState(false);
  const [employee, setEmployee] = useState<Employee>();

  const saveEmployee = (employee: Employee) => {
    setEmployeeList((prev) => [...prev, employee]);
  };

  const viewEmployee = (employee: Employee) => {
    setOpen(true);
    setEmployee(employee);
  };

  return (
    <>
      <ViewEmployee
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Employee Data"
      >
        <div className="regForm">
          <label htmlFor="name">Username</label>
          <p id="name">{employee?.name}</p>
          <label htmlFor="email">Email</label>
          <p id="email">{employee?.email}</p>
          <label htmlFor="department">Department</label>
          <p id="department">{employee?.department}</p>
          <label htmlFor="workMode">Work Mode</label>
          <p id="workMode">{employee?.workMode}</p>
          <button onClick={() => setOpen(false)}>Close</button>
        </div>
      </ViewEmployee>
      <EmployeeRegForm setEmployeeList={saveEmployee} />
      <EmployeeList employeeList={employeeList} viewEmployee={viewEmployee} />
    </>
  );
}

export default App;
