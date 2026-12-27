import type { Employee } from "../types";

interface EmployeeListProps {
  employeeList: Employee[];
  viewEmployee: (employee: Employee) => void;
}

const EmployeeList = ({ employeeList, viewEmployee }: EmployeeListProps) => {
  const getEmployeeRow = (employee: Employee) => {
    return (
      <tr key={employee.id}>
        <td>{employee.id}</td>
        <td>{employee.name}</td>
        <td>{employee.email}</td>
        <td>{employee.department}</td>
        <td>
          <button
            style={{ backgroundColor: "#53ff03" }}
            onClick={() => {
              viewEmployee(employee);
            }}
          >
            View
          </button>
        </td>
      </tr>
    );
  };
  return (
    <>
      <div className="tableHolder">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>USERNAME</th>
              <th>EMAIL</th>
              <th>DEPARTMENT</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {employeeList.map((employee) => {
              return getEmployeeRow(employee);
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default EmployeeList;
