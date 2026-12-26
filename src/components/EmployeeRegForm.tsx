import type React from "react";
import { useState, type ChangeEvent } from "react";
import {
  DepartmentError,
  EmailError,
  UsernameError,
  WORK_MODE_ERROR,
} from "../utils/Constants";
import type { Employee } from "../types";

interface EmployeeRegProps {
  setEmployeeList: (employee: Employee) => void;
}

const EmployeeRegForm = ({ setEmployeeList }: EmployeeRegProps) => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [acceptTerm, setAcceptTerm] = useState(false);

  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [departmentError, setDepartmentError] = useState("");
  const [workmodeError, setWorkModeError] = useState("");
  const [acceptTermError, setAcceptTermError] = useState("");

  const workModeOptions = ["Office", "Hybrid", "Remote"];

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      isEmpty(department) ||
      isEmpty(username) ||
      isEmpty(email) ||
      isEmpty(workMode) ||
      !acceptTerm
    ) {
      setDepartmentError(isEmpty(department) ? DepartmentError : "");
      setUsernameError(isEmpty(username) ? UsernameError : "");
      setEmailError(isEmpty(email) ? EmailError : "");
      setWorkModeError(isEmpty(workMode) ? WORK_MODE_ERROR : "");
      setAcceptTermError(acceptTerm ? "" : "Please accept the terms");
      return;
    }
    // register user clear form;
    const employee: Employee = {
      id: Math.random(),
      name: username,
      email: email,
      department: department,
      experience: 0,
      isTermAccepted: acceptTerm,
      workMode: workMode,
    };
    setEmployeeList(employee);
    setUserName("");
    setEmail("");
    setDepartment("");
    setWorkMode("");
    setEmailError("");
    setUsernameError("");
    setDepartmentError("");
    setWorkMode("");
    setWorkModeError("");
    setAcceptTermError("");
    setAcceptTerm(false);
  };

  const userNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setUserName(target);
    setUsernameError(!isEmpty(target) ? "" : "Username should not be empty");
  };

  const emailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setEmail(target);
    setEmailError(!isEmpty(target) ? "" : "Please an enter email");
  };

  const departmentChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const target = e.target.value;
    setDepartment(target);
    console.log(target);
    setDepartmentError(!isEmpty(target) ? "" : "Please select department");
  };

  const changeWorkMode = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setWorkMode(target);
    setWorkModeError(isEmpty(target) ? WORK_MODE_ERROR : "");
  };

  const changeAcceptTerm = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.checked;
    setAcceptTerm(target);
    setAcceptTermError(target ? "" : "Please accept the terms.");
  };

  const resetForm = () => {
    setUserName("");
    setEmail("");
    setDepartment("");
    setWorkMode("");
    setEmailError("");
    setUsernameError("");
    setDepartmentError("");
    setWorkMode("");
    setWorkModeError("");
    setAcceptTermError("");
    setAcceptTerm(false);
  };

  const isEmpty = (element: string): boolean => {
    return element === "" || element.trim() === "";
  };

  return (
    <>
      <div className="formHolder">
        <form className="regForm" onSubmit={handleRegistration}>
          <label htmlFor="username">Username</label>
          <div>
            <p className="error">{usernameError}</p>
            <input
              className="customInput"
              id="username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => userNameChange(e)}
            />
          </div>
          <label htmlFor="email">Email</label>
          <div>
            <p className="error">{emailError}</p>
            <input
              className="customInput"
              id="email"
              type="email"
              placeholder="user@xyz.com"
              value={email}
              onChange={(e) => emailChange(e)}
            />
          </div>

          <label htmlFor="Department">Department</label>
          <div>
            <p className="error">{departmentError}</p>
            <select
              id="Department"
              value={department}
              onChange={(e) => departmentChange(e)}
            >
              <option value="" disabled>
                Select department
              </option>
              <option value="developer">Software Engineer</option>
              <option value="qa">QA</option>
              <option value="finance">Finance</option>
              <option value="hr">HR</option>
            </select>
          </div>
          <label htmlFor="workModeOptions">Selected Workmode</label>
          <div>
            <p className="error">{workmodeError}</p>
            <div className="workModeOptions" id="workModeOptions">
              {workModeOptions.map((option) => (
                <label key={option}>
                  <input
                    className="customInput"
                    type="radio"
                    name="workMode"
                    checked={workMode === option}
                    value={option}
                    onChange={(e) => changeWorkMode(e)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="error">{acceptTermError}</p>
            <input
              id="acceptTerm"
              type="checkbox"
              checked={acceptTerm}
              onChange={(e) => changeAcceptTerm(e)}
            />
            <label htmlFor="acceptTerm">Accept terms & Lisence</label>
          </div>
          <br />
          <div
            style={{ display: "grid", gridTemplateColumns: "max-content 1fr" }}
          >
            <button type="submit">Register</button>
            <button
              onClick={(e) => {
                e.preventDefault();
                resetForm();
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EmployeeRegForm;
