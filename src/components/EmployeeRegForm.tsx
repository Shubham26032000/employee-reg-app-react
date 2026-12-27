import type React from "react";
import { useState, type ChangeEvent } from "react";
import {
  ACCEPT_TERM_ERROR,
  DEPARTMENT_ERROR,
  DepartmentError,
  EMAIL_ERROR,
  EmailError,
  USERNAME_ERROR,
  UsernameError,
  WORK_MODE_ERROR,
} from "../utils/Constants";
import type { Employee } from "../types";

interface EmployeeRegProps {
  setEmployeeList: (employee: Employee) => void;
}

const EmployeeRegForm = ({ setEmployeeList }: EmployeeRegProps) => {
  const [formData, setFormData] = useState<{
    username: string;
    email: string;
    department: string;
    workMode: string;
    acceptTerm: boolean;
  }>({
    username: "",
    email: "",
    department: "",
    workMode: "",
    acceptTerm: false,
  });

  // const [username, setUserName] = useState("");
  // const [email, setEmail] = useState("");
  // const [department, setDepartment] = useState("");
  // const [workMode, setWorkMode] = useState("");
  // const [acceptTerm, setAcceptTerm] = useState(false);

  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [departmentError, setDepartmentError] = useState("");
  const [workmodeError, setWorkModeError] = useState("");
  const [acceptTermError, setAcceptTermError] = useState("");
  const [formErrorHandler, setFormErrorHandler] = useState<{
    usernameError: string;
    emailError: string;
    departmentError: string;
    workmodeError: string;
    acceptTermError: string;
  }>({
    usernameError: "",
    emailError: "",
    departmentError: "",
    workmodeError: "",
    acceptTermError: "",
  });
  const workModeOptions = ["Office", "Hybrid", "Remote"];

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      isEmpty(formData.department) ||
      isEmpty(formData.username) ||
      isEmpty(formData.email) ||
      isEmpty(formData.workMode) ||
      !formData.acceptTerm
    ) {
      setDepartmentError(isEmpty(formData.department) ? DepartmentError : "");
      setUsernameError(isEmpty(formData.username) ? UsernameError : "");
      setEmailError(isEmpty(formData.email) ? EmailError : "");
      setWorkModeError(isEmpty(formData.workMode) ? WORK_MODE_ERROR : "");
      setAcceptTermError(formData.acceptTerm ? "" : "Please accept the terms");
      return;
    }
    // register user clear form;
    const employee: Employee = {
      id: crypto.randomUUID(),
      name: formData.username,
      email: formData.email,
      department: formData.department,
      experience: 0,
      isTermAccepted: formData.acceptTerm,
      workMode: formData.workMode,
    };
    setEmployeeList(employee);
    resetForm();
  };

  const userNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setFormData((prev) => ({ ...prev, username: target }));
    setFormErrorHandler((prev) => ({
      ...prev,
      usernameError: !isEmpty(target) ? "" : USERNAME_ERROR,
    }));
  };

  const emailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setFormData((prev) => ({ ...prev, email: target }));
    setFormErrorHandler((prev) => ({
      ...prev,
      emailError: !isEmpty(target) ? "" : EMAIL_ERROR,
    }));
  };

  const departmentChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const target = e.target.value;
    setFormData((prev) => ({ ...prev, department: target }));
    setFormErrorHandler((prev) => ({
      ...prev,
      departmentError: !isEmpty(target) ? "" : DEPARTMENT_ERROR,
    }));
  };

  const changeWorkMode = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.value;
    setFormData((prev) => ({ ...prev, workMode: target }));
    setFormErrorHandler((prev) => ({
      ...prev,
      workmodeError: isEmpty(target) ? WORK_MODE_ERROR : "",
    }));
  };

  const changeAcceptTerm = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target.checked;
    setFormData((prev) => ({ ...prev, acceptTerm: target }));
    setFormErrorHandler((prev) => ({
      ...prev,
      acceptTermError: target ? "" : ACCEPT_TERM_ERROR,
    }));
  };

  const resetForm = () => {
    setFormErrorHandler({
      usernameError: "",
      emailError: "",
      departmentError: "",
      workmodeError: "",
      acceptTermError: "",
    });
    setFormData({
      username: "",
      email: "",
      department: "",
      workMode: "",
      acceptTerm: false,
    });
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
            <p className="error">{formErrorHandler.usernameError}</p>
            <input
              className="customInput"
              id="username"
              type="text"
              placeholder="Username"
              value={formData?.username}
              onChange={(e) => userNameChange(e)}
            />
          </div>
          <label htmlFor="email">Email</label>
          <div>
            <p className="error">{formErrorHandler.emailError}</p>
            <input
              className="customInput"
              id="email"
              type="email"
              placeholder="user@xyz.com"
              value={formData?.email}
              onChange={(e) => emailChange(e)}
            />
          </div>

          <label htmlFor="Department">Department</label>
          <div>
            <p className="error">{formErrorHandler.departmentError}</p>
            <select
              id="Department"
              value={formData?.department}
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
            <p className="error">{formErrorHandler.workmodeError}</p>
            <div className="workModeOptions" id="workModeOptions">
              {workModeOptions.map((option) => (
                <label key={option}>
                  <input
                    className="customInput"
                    type="radio"
                    name="workMode"
                    checked={formData?.workMode === option}
                    value={option}
                    onChange={(e) => changeWorkMode(e)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="error">{formErrorHandler.acceptTermError}</p>
            <input
              id="acceptTerm"
              type="checkbox"
              checked={formData?.acceptTerm}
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
