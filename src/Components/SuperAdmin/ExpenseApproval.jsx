import React, { useState, useMemo } from 'react';
import '../../Styles/SuperAdmin/ExpenseApprovalForm.css';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'; 

// Mock Data updated with 'purpose' field
const initialExpenses = [
  { 
    id: 1, 
    teacherName: "CA Ramesh Kumar", 
    employeeId: "TCH502", 
    expenseDate: "05-10-2025", 
    submittedDate: "06-10-2025", 
    status: "Pending", 
    amount: "₹2,500", 
    approvalDate: "-", 
    purpose: "Travel expenses for guest lecture at CMA campus" 
  },
  { 
    id: 2, 
    teacherName: "Prof. Priya Singh", 
    employeeId: "TCH510", 
    expenseDate: "12-09-2025", 
    submittedDate: "15-09-2025", 
    status: "Approved", 
    amount: "₹1,800", 
    approvalDate: "16-09-2025", 
    purpose: "Purchase of training materials and software license" 
  },
  { 
    id: 3, 
    teacherName: "Dr. Alok Verma", 
    employeeId: "TCH505", 
    expenseDate: "01-10-2025", 
    submittedDate: "01-10-2025", 
    status: "Rejected", 
    amount: "₹4,200", 
    approvalDate: "03-10-2025", 
    purpose: "Accommodation during the regional academic conference" 
  },
  { 
    id: 4, 
    teacherName: "Ms. Leena Sharma", 
    employeeId: "TCH512", 
    expenseDate: "15-10-2025", 
    submittedDate: "16-10-2025", 
    status: "Approved", 
    amount: "₹850", 
    approvalDate: "16-10-2025", 
    purpose: "Reimbursement for printing examination papers" 
  },
  { 
    id: 5, 
    teacherName: "Er. Vivek Joshi", 
    employeeId: "TCH508", 
    expenseDate: "20-10-2025", 
    submittedDate: "21-10-2025", 
    status: "Pending", 
    amount: "₹1,550", 
    approvalDate: "-", 
    purpose: "Subscription renewal for engineering software" 
  },
  { 
    id: 6, 
    teacherName: "Smt. Kavita Reddy", 
    employeeId: "TCH501", 
    expenseDate: "22-10-2025", 
    submittedDate: "23-10-2025", 
    status: "Pending", 
    amount: "₹7,900", 
    approvalDate: "-", 
    purpose: "Purchase of new smart monitor for classroom presentation" 
  },
  { // NEW DATA 7
    id: 7, 
    teacherName: "Dr. Sandeep K.", 
    employeeId: "TCH515", 
    expenseDate: "18-10-2025", 
    submittedDate: "20-10-2025", 
    status: "Approved", 
    amount: "₹1,200", 
    approvalDate: "20-10-2025", 
    purpose: "Mileage reimbursement for local school visit" 
  },
  { // NEW DATA 8
    id: 8, 
    teacherName: "Prof. Arti Vohra", 
    employeeId: "TCH509", 
    expenseDate: "24-10-2025", 
    submittedDate: "24-10-2025", 
    status: "Pending", 
    amount: "₹9,100", 
    approvalDate: "-", 
    purpose: "New desk chair and ergonomic keyboard" 
  },
  { // NEW DATA 9
    id: 9, 
    teacherName: "Mr. Rohan Gupta", 
    employeeId: "TCH503", 
    expenseDate: "05-09-2025", 
    submittedDate: "07-09-2025", 
    status: "Rejected", 
    amount: "₹550", 
    approvalDate: "07-09-2025", 
    purpose: "Snack purchases for departmental meeting (Policy Violation)" 
  },
  { // NEW DATA 10
    id: 10, 
    teacherName: "Dr. Neha Patel", 
    employeeId: "TCH511", 
    expenseDate: "10-10-2025", 
    submittedDate: "11-10-2025", 
    status: "Pending", 
    amount: "₹3,750", 
    approvalDate: "-", 
    purpose: "Online course fee for professional development" 
  }
];

const FILTER_OPTIONS = ['All', 'Pending', 'Approved', 'Rejected'];

const ExpenseApprovalDashboard = () => {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false); 

  const updateExpenseStatus = (expenseId, newStatus) => {
    setExpenses(prevExpenses =>
      prevExpenses.map(expense =>
        expense.id === expenseId && expense.status === 'Pending' 
          ? { 
              ...expense, 
              status: newStatus, 
              approvalDate: newStatus !== 'Pending' ? new Date().toLocaleDateString('en-GB') : '-'
            }
          : expense
      )
    );
  };

  const handleReject = (expenseId) => {
    if (window.confirm(`Are you sure you want to REJECT expense ID ${expenseId}?`)) {
      updateExpenseStatus(expenseId, 'Rejected');
    }
  };

  const handleApprove = (expenseId) => {
    if (window.confirm(`Are you sure you want to APPROVE expense ID ${expenseId}?`)) {
      updateExpenseStatus(expenseId, 'Approved');
    }
  };

  const handleFilterChange = (status) => {
    setFilterStatus(status);
    setIsFilterOpen(false);
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const statusMatch = filterStatus === 'All' || expense.status === filterStatus;
      const searchLower = searchText.toLowerCase();
      const searchMatch = 
        expense.teacherName.toLowerCase().includes(searchLower) ||
        expense.employeeId.toLowerCase().includes(searchLower) ||
        expense.purpose.toLowerCase().includes(searchLower); // Allow searching by purpose

      return statusMatch && searchMatch;
    });
  }, [expenses, searchText, filterStatus]);

  return (
    <div className="EXP_approval-dashboard">
      <h1 className="EXP_header">Expense Approval Requests</h1>

      {/* --- Search Bar and Filters --- */}
      <div className="EXP_controls-row">
        <div className="EXP_search-container">
          <input
            type="text"
            placeholder="Search by Name, ID, or Purpose..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="EXP_search-input"
          />
        </div>
        
        {/* Custom Filter Dropdown */}
        <div className="EXP_custom-dropdown-wrapper">
            <div 
                className="EXP_custom-select EXP_search-input"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                tabIndex="0" 
                role="button" 
                aria-haspopup="listbox"
                aria-expanded={isFilterOpen}
            >
                <div className="EXP_select-label">{filterStatus} Statuses</div>
                {isFilterOpen ? <FaChevronUp className="EXP_dropdown-icon" /> : <FaChevronDown className="EXP_dropdown-icon" />}
            </div>

            {/* Dropdown Options List */}
            {isFilterOpen && (
                <div className="EXP_dropdown-options-container">
                    <ul 
                        className="EXP_dropdown-options-list"
                        role="listbox"
                        aria-activedescendant={filterStatus}
                    >
                        {FILTER_OPTIONS.map(option => (
                            <li 
                                key={option}
                                className={`EXP_dropdown-option ${filterStatus === option ? 'EXP_selected' : ''}`}
                                onClick={() => handleFilterChange(option)}
                                role="option"
                                aria-selected={filterStatus === option}
                            >
                                {option} Statuses
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>

      {/* --- Expenses Table inside Card --- */}
      <div className="EXP_card EXP_table-container">
        <table className="EXP_table">
          <thead className="EXP_thead">
            <tr>
              <th className="EXP_th">Teacher Name</th>
              <th className="EXP_th">ID</th>
              <th className="EXP_th">Amount</th>
              <th className="EXP_th">Purpose</th> {/* <--- NEW COLUMN HEADER */}
              <th className="EXP_th">Submitted Date</th>
              <th className="EXP_th">Approval Status</th>
              <th className="EXP_th">Approval Date</th>
              <th className="EXP_th EXP_actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <tr key={expense.id} className="EXP_tr">
                  <td className="EXP_td EXP_name">{expense.teacherName}</td>
                  <td className="EXP_td">{expense.employeeId}</td>
                  <td className="EXP_td EXP_amount">{expense.amount}</td>
                  <td className="EXP_td EXP_purpose">{expense.purpose}</td> {/* <--- NEW COLUMN DATA */}
                  <td className="EXP_td">{expense.submittedDate}</td>
                  <td className="EXP_td">
                    <span className={`EXP_status-tag EXP_${expense.status.toLowerCase()}`}>
                      {expense.status}
                    </span>
                  </td>
                  <td className="EXP_td EXP_date">{expense.approvalDate}</td>
                  <td className="EXP_td EXP_actions-col">
                    {expense.status === 'Pending' ? (
                      <div className="EXP_actions-group">
                        <button 
                          className="EXP_action-button EXP_approve btn btn-primary btn-sm" 
                          onClick={() => handleApprove(expense.id)}
                        >
                          Approve
                        </button>
                        <button 
                          className="EXP_action-button EXP_reject btn btn-secondary btn-sm" 
                          onClick={() => handleReject(expense.id)}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="EXP_action-done">Review Complete</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr className="EXP_tr">
                <td colSpan="8" className="EXP_td EXP_empty-row">No expenses found matching your criteria.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseApprovalDashboard;