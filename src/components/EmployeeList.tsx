import type { Employee } from "../types";

interface EmployeeListProps {
  employeeList: Employee[];
  viewEmployee: (employee: Employee) => void;
}

const EmployeeList = ({ employeeList, viewEmployee }: EmployeeListProps) => {
  const getEmployeeRow = (employee: Employee) => {
    return (
      <tr>
        <td>{employee.id}</td>
        <td>{employee.name}</td>
        <td>{employee.email}</td>
        <td>{employee.department}</td>
        <td>{employee.experience}</td>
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
            <th>ID</th>
            <th>USERNAME</th>
            <th>EMAIL</th>
            <th>DEPARTMENT</th>
            <th>EXPERIENCE</th>
            <th>Details</th>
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
