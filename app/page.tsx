"use client";

import { useEffect, useState } from "react";
import TransactionTable from "@/components/dashboard/TransactionTable";
import SummaryCard from "@/components/dashboard/SummaryCard";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  status: string;
  type: "income" | "expense";
  accountType: "personal" | "business";
};

type Payment = {
  id: number;
  name: string;
  amount: number;
  date: string;
  method: string;
  type: "income" | "expense";
  status: "completed" | "pending" | "failed";
  accountType: "personal" | "business";
};



type SavingsGoal = {
  id: number;
  name: string;
  targetAmount: number;
  targetDate: string;
  accountType: "personal" | "business";
};

type SavingsContribution = {
  id: number;
  goalId: number;
  amount: number;
  date: string;
  note: string;
};


type Budget = {
  id: number;
  category: string;
  amount: number;
  month: string;
  accountType: "personal" | "business";
};


const navigation = [
  { name: "Dashboard", icon: "▦" },
  { name: "Transactions", icon: "↔" },
  { name: "Cash Flow", icon: "📈" },
  { name: "Budgets", icon: "◉" },
  { name: "Savings Goals", icon: "🎯" },
  { name: "Reports", icon: "📊" },
  { name: "Payments", icon: "⇧" },
  { name: "Settings", icon: "⚙" },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount);
}

const sampleTransactions: Transaction[] = [
  {
    id: 1,
    name: "Salary Payment",
    category: "Income",
    date: "Oct 24, 2026",
    amount: 450000,
    status: "Completed",
    type: "income",
    accountType: "personal",
  },
  {
    id: 2,
    name: "Netflix Subscription",
    category: "Entertainment",
    date: "Oct 23, 2026",
    amount: -6500,
    status: "Completed",
    type: "expense",
    accountType: "personal",
  },
  {
    id: 3,
    name: "Transfer to Chidi",
    category: "Transfer",
    date: "Oct 22, 2026",
    amount: -25000,
    status: "Pending",
    type: "expense",
    accountType: "personal",
  },
  {
    id: 4,
    name: "Freelance Payment",
    category: "Income",
    date: "Oct 21, 2026",
    amount: 125000,
    status: "Completed",
    type: "income",
    accountType: "business",
  },
  {
    id: 5,
    name: "Electricity Bill",
    category: "Utilities",
    date: "Oct 20, 2026",
    amount: -18000,
    status: "Completed",
    type: "expense",
    accountType: "personal",
  },
];

export default function Home() {

const [transactions, setTransactions] = useState<Transaction[]>([]);
const [payments, setPayments] = useState<Payment[]>([]);
const [isPaymentsLoaded, setIsPaymentsLoaded] = useState(false);
const [budgets, setBudgets] = useState<Budget[]>([]);

const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
const [savingsContributions, setSavingsContributions] = useState<
  SavingsContribution[]
>([]);

const [isSavingsGoalsLoaded, setIsSavingsGoalsLoaded] = useState(false);
const [isSavingsContributionsLoaded, setIsSavingsContributionsLoaded] =
  useState(false);

const [selectedSavingsAccount, setSelectedSavingsAccount] = useState<
  "personal" | "business"
>("personal");

const [showAddSavingsGoal, setShowAddSavingsGoal] = useState(false);
const [editingSavingsGoalId, setEditingSavingsGoalId] = useState<
  number | null
>(null);

const [newSavingsGoal, setNewSavingsGoal] = useState({
  name: "",
  targetAmount: "",
  targetDate: "",
  accountType: "personal",
});


const [showAddContribution, setShowAddContribution] = useState(false);
const [editingContributionId, setEditingContributionId] = useState<
  number | null
>(null);

const [selectedContributionGoalId, setSelectedContributionGoalId] =
  useState<number | null>(null);

const [newContribution, setNewContribution] = useState({
  amount: "",
  date: "",
  note: "",
});

useEffect(() => {
  setNewContribution((previous) => ({
    ...previous,
    date:
      previous.date || new Date().toISOString().split("T")[0],
  }));
}, []);

const [activeSection, setActiveSection] = useState("Dashboard");

const [isBudgetsLoaded, setIsBudgetsLoaded] = useState(false);
useEffect(() => {
  const savedBudgets = localStorage.getItem("nairaflow_budgets");

  if (savedBudgets) {
    try {
      setBudgets(JSON.parse(savedBudgets));
    } catch {
      setBudgets([]);
    }
  }

  setIsBudgetsLoaded(true);
}, []);


useEffect(() => {
  const savedGoals = localStorage.getItem("nairaflow_savings_goals");

  if (savedGoals) {
    try {
      setSavingsGoals(JSON.parse(savedGoals));
    } catch {
      setSavingsGoals([]);
    }
  }

  setIsSavingsGoalsLoaded(true);
}, []);


useEffect(() => {
  if (!isSavingsGoalsLoaded) return;

  localStorage.setItem(
    "nairaflow_savings_goals",
    JSON.stringify(savingsGoals)
  );
}, [savingsGoals, isSavingsGoalsLoaded]);


useEffect(() => {
  const savedContributions = localStorage.getItem(
    "nairaflow_savings_contributions"
  );

  if (savedContributions) {
    try {
      setSavingsContributions(JSON.parse(savedContributions));
    } catch {
      setSavingsContributions([]);
    }
  }

  setIsSavingsContributionsLoaded(true);
}, []);


useEffect(() => {
  if (!isSavingsContributionsLoaded) return;

  localStorage.setItem(
    "nairaflow_savings_contributions",
    JSON.stringify(savingsContributions)
  );
}, [savingsContributions, isSavingsContributionsLoaded]);


const [selectedBudgetAccount, setSelectedBudgetAccount] = useState<
  "personal" | "business"
>("personal");

const [selectedCashFlowAccount, setSelectedCashFlowAccount] = useState<
  "all" | "personal" | "business"
>("all");

const [cashFlowMonth, setCashFlowMonth] = useState("");

useEffect(() => {
  setCashFlowMonth((previous) => {
    if (previous) return previous;

    const now = new Date();

    return `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;
  });
}, []);


const [selectedBudgetMonth, setSelectedBudgetMonth] = useState("");

useEffect(() => {
  setSelectedBudgetMonth((previous) => {
    if (previous) return previous;

    const now = new Date();

    return `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;
  });
}, []);

const filteredBudgets = budgets.filter(
  (budget) =>
    budget.accountType === selectedBudgetAccount &&
    budget.month === selectedBudgetMonth
);

const getSavingsGoalTotal = (goal: SavingsGoal) => {
  return savingsContributions
    .filter((contribution) => contribution.goalId === goal.id)
    .reduce((total, contribution) => total + contribution.amount, 0);
};

const getSavingsGoalRemaining = (goal: SavingsGoal) => {
  return Math.max(0, goal.targetAmount - getSavingsGoalTotal(goal));
};

const getSavingsGoalVariance = (goal: SavingsGoal) => {
  return Math.max(0, getSavingsGoalTotal(goal) - goal.targetAmount);
};

const getSavingsGoalPercentage = (goal: SavingsGoal) => {
  return goal.targetAmount > 0
    ? (getSavingsGoalTotal(goal) / goal.targetAmount) * 100
    : 0;
};


const filteredSavingsGoals = savingsGoals.filter(
  (goal) => goal.accountType === selectedSavingsAccount
);

const cashFlowTransactions = transactions.filter((transaction) => {
  const transactionDate = new Date(transaction.date);

  const transactionMonth = `${transactionDate.getFullYear()}-${String(
    transactionDate.getMonth() + 1
  ).padStart(2, "0")}`;

  const matchesMonth = transactionMonth === cashFlowMonth;

  const matchesAccount =
    selectedCashFlowAccount === "all" ||
    transaction.accountType === selectedCashFlowAccount;

  return matchesMonth && matchesAccount;
});


// Cash Flow Summary Calculations

const totalCashInflow = cashFlowTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);

const totalCashOutflow = cashFlowTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );

const netCashFlow = totalCashInflow - totalCashOutflow;

// Six-Month Cash Flow Trends

const sixMonthCashFlow = Array.from({ length: 6 }, (_, index) => {
  const [year, month] = cashFlowMonth.split("-").map(Number);

  const date = new Date(year, month - 1 - (5 - index), 1);

  const monthKey = `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;

  const monthTransactions = transactions.filter((transaction) => {
    const transactionDate = new Date(transaction.date);

    const transactionMonth = `${transactionDate.getFullYear()}-${String(
      transactionDate.getMonth() + 1
    ).padStart(2, "0")}`;

    const matchesMonth = transactionMonth === monthKey;

    const matchesAccount =
      selectedCashFlowAccount === "all" ||
      transaction.accountType === selectedCashFlowAccount;

    return matchesMonth && matchesAccount;
  });

  const inflow = monthTransactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const outflow = monthTransactions
    .filter((transaction) => transaction.amount < 0)
    .reduce(
      (total, transaction) => total + Math.abs(transaction.amount),
      0
    );

  return {
    month: date.toLocaleString("en-GB", { month: "short", year: "numeric" }),
    inflow,
    outflow,
    net: inflow - outflow,
  };
});

const cashFlowChartMaximum = Math.max(
  ...sixMonthCashFlow.flatMap((item) => [item.inflow, item.outflow]),
  1
);

const totalSavingsTarget = filteredSavingsGoals.reduce(
  (total, goal) => total + goal.targetAmount,
  0
);

const totalActualSavings = filteredSavingsGoals.reduce(
  (total, goal) => total + getSavingsGoalTotal(goal),
  0
);

const totalSavingsRemaining = Math.max(
  0,
  totalSavingsTarget - totalActualSavings
);

const totalSavingsVariance = Math.max(
  0,
  totalActualSavings - totalSavingsTarget
);

const totalSavingsPercentage =
  totalSavingsTarget > 0
    ? (totalActualSavings / totalSavingsTarget) * 100
    : 0;



const getBudgetSpent = (budget: Budget) => {
  return transactions
    .filter((transaction) => {
      const transactionDate = new Date(transaction.date);

      const transactionMonth = `${transactionDate.getFullYear()}-${String(
        transactionDate.getMonth() + 1
      ).padStart(2, "0")}`;

      return (
        transaction.category.toLowerCase() === budget.category.toLowerCase() &&
        transaction.accountType === budget.accountType &&
        transactionMonth === budget.month &&
        transaction.amount < 0
      );
    })
    .reduce(
      (total, transaction) => total + Math.abs(transaction.amount),
      0
    );
};

const getBudgetRemaining = (budget: Budget) => {
  return budget.amount - getBudgetSpent(budget);
};

const getBudgetPercentage = (budget: Budget) => {
  return budget.amount > 0
    ? (getBudgetSpent(budget) / budget.amount) * 100
    : 0;
};




const totalBudgetAmount = filteredBudgets.reduce(
  (total, budget) => total + budget.amount,
  0
);

const totalBudgetSpent = filteredBudgets.reduce(
  (total, budget) => total + getBudgetSpent(budget),
  0
);

const totalBudgetRemaining = totalBudgetAmount - totalBudgetSpent;

const totalBudgetPercentage =
  totalBudgetAmount > 0
    ? (totalBudgetSpent / totalBudgetAmount) * 100
    : 0;


const monthlyExpenseTransactions = transactions.filter((transaction) => {
  const transactionDate = new Date(transaction.date);

  const transactionMonth = `${transactionDate.getFullYear()}-${String(
    transactionDate.getMonth() + 1
  ).padStart(2, "0")}`;

  return (
    transaction.accountType === selectedBudgetAccount &&
    transactionMonth === selectedBudgetMonth &&
    transaction.amount < 0
  );
});

const spendingByCategory = monthlyExpenseTransactions.reduce<
  Record<string, { category: string; amount: number }>
>((result, transaction) => {
  const categoryKey = transaction.category.trim().toLowerCase();

  if (!result[categoryKey]) {
    result[categoryKey] = {
      category: transaction.category,
      amount: 0,
    };
  }

  result[categoryKey].amount += Math.abs(transaction.amount);

  return result;
}, {});

const spendingInsights = Object.values(spendingByCategory).sort(
  (a, b) => b.amount - a.amount
);

const totalInsightExpenses = spendingInsights.reduce(
  (total, item) => total + item.amount,
  0
);

const topSpendingCategory = spendingInsights[0] ?? null;

const topSpendingPercentage =
  totalInsightExpenses > 0 && topSpendingCategory
    ? (topSpendingCategory.amount / totalInsightExpenses) * 100
    : 0;


const [isTransactionsLoaded, setIsTransactionsLoaded] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [filterType, setFilterType] = useState("All");
const [filterAccount, setFilterAccount] = useState("All");
const [reportMonth, setReportMonth] = useState("");
const [reportPeriod, setReportPeriod] = useState<
  "monthly" | "quarterly" | "annual"
>("monthly");
const [currentPage, setCurrentPage] = useState(1);
const [selectedTransaction, setSelectedTransaction] =
useState<Transaction | null>(null);
const [sortOrder, setSortOrder] = useState("newest");
const [dateRange, setDateRange] = useState("all");
const [startDate, setStartDate] = useState("");
const [endDate, setEndDate] = useState("");
const [importMessage, setImportMessage] = useState("");
const [importSummary, setImportSummary] = useState({
  imported: 0,
  rejected: 0,
  duplicates: 0,
});
const [showImportSummary, setShowImportSummary] = useState(false);
const [showAddTransaction, setShowAddTransaction] = useState(false);
const [showAddBudget, setShowAddBudget] = useState(false);
const [showAddPayment, setShowAddPayment] = useState(false);
const [editingBudgetId, setEditingBudgetId] = useState<number | null>(null);
const [editingTransactionId, setEditingTransactionId] = useState<number | null>(null);

console.log("Show Add Transaction:", showAddTransaction);

const [newTransaction, setNewTransaction] = useState({
  name: "",
  category: "",
  date: "",
  amount: "",
  status: "Completed",
  type: "income",
  accountType: "personal",
});

const [newPayment, setNewPayment] = useState({
  name: "",
  amount: "",
  date: "",
  method: "Bank Transfer",
  type: "income" as "income" | "expense",
  status: "completed" as "completed" | "pending" | "failed",
  accountType: "personal" as "personal" | "business",
});

const [newBudget, setNewBudget] = useState({
  category: "",
  amount: "",
  month: "",
  accountType: "personal",
});



const [today, setToday] = useState<Date | null>(null);

useEffect(() => {
  setToday(new Date());
}, []);


useEffect(() => {
  const currentDate = new Date();

  const currentMonth = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, "0"),
  ].join("-");

  setReportMonth(currentMonth);
}, []);

useEffect(() => {
  try {
    const savedTransactions = localStorage.getItem("nairaflow_transactions");

    if (savedTransactions !== null) {
      const parsedTransactions = JSON.parse(savedTransactions);

      if (Array.isArray(parsedTransactions)) {
        setTransactions(parsedTransactions);
      } else {
        setTransactions(sampleTransactions);
      }
    } else {
      setTransactions(sampleTransactions);
    }
  } catch (error) {
    console.error("Error loading transactions:", error);
    setTransactions(sampleTransactions);
  } finally {
    setIsTransactionsLoaded(true);
  }
}, []);

useEffect(() => {
  try {
    const savedPayments = localStorage.getItem("nairaflow_payments");

    if (savedPayments !== null) {
      const parsedPayments = JSON.parse(savedPayments);

      if (Array.isArray(parsedPayments)) {
        setPayments(parsedPayments);
      } else {
        setPayments([]);
      }
    } else {
      setPayments([]);
    }
  } catch (error) {
    console.error("Error loading payments:", error);
    setPayments([]);
  } finally {
    setIsPaymentsLoaded(true);
  }
}, []);

useEffect(() => {
  if (!isTransactionsLoaded) return;

  localStorage.setItem(
    "nairaflow_transactions",
    JSON.stringify(transactions)
  );
}, [transactions, isTransactionsLoaded]);

useEffect(() => {
  if (!isPaymentsLoaded) return;

  localStorage.setItem(
    "nairaflow_payments",
    JSON.stringify(payments)
  );
}, [payments, isPaymentsLoaded]);

useEffect(() => {
  const savedBudgets = localStorage.getItem("nairaflow_budgets");

  if (savedBudgets) {
    try {
      setBudgets(JSON.parse(savedBudgets));
    } catch {
      setBudgets([]);
    }
  }

  setIsBudgetsLoaded(true);
}, []);

useEffect(() => {
  if (!isBudgetsLoaded) return;

  localStorage.setItem(
    "nairaflow_budgets",
    JSON.stringify(budgets)
  );
}, [budgets, isBudgetsLoaded]);


  const clearSearchAndFilters = () => {
  setSearchTerm("");
  setFilterType("All");
  setDateRange("all");
  setStartDate("");
  setEndDate("");
  setCurrentPage(1);
  setFilterAccount("All");
};
  
const filteredTransactions = transactions.filter((transaction) => {
  const matchesSearch =
    transaction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.category.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesType =
    filterType === "All" ||
    (filterType === "Income"  &&  transaction.amount > 0) || 
    (filterType === "Expense" && transaction.amount < 0);

  const matchesAccount =
  filterAccount === "All" ||
  transaction.accountType === filterAccount.toLowerCase();  

  const transactionDate = new Date(transaction.date);

if (!today && dateRange !== "all" && dateRange !== "custom") {
  return false;
}

const currentDate = today ? new Date(today) : null;

currentDate?.setHours(0, 0, 0, 0);
transactionDate.setHours(0, 0, 0, 0);

  const daysDifference = currentDate
  ? (currentDate.getTime() - transactionDate.getTime()) /
    (1000 * 60 * 60 * 24)
  : -1;

  const matchesDate =
  dateRange === "all" ||
  (dateRange === "today" && daysDifference === 0) ||
  (dateRange === "7days" && daysDifference >= 0 && daysDifference <= 7) ||
  (dateRange === "30days" && daysDifference >= 0 && daysDifference <= 30) ||
  (dateRange === "month" &&
    currentDate !== null &&
    transactionDate.getMonth() === currentDate.getMonth() &&
    transactionDate.getFullYear() === currentDate.getFullYear()) ||
  (dateRange === "custom" &&
    startDate !== "" &&
    endDate !== "" &&
    transactionDate >= new Date(`${startDate}T00:00:00`) &&
    transactionDate <= new Date(`${endDate}T23:59:59.999`));

  return matchesSearch && matchesType && matchesDate && matchesAccount;
});
  


const sortedTransactions = [...filteredTransactions].sort((a, b) => {
  if (sortOrder === "newest") {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  }

  if (sortOrder === "oldest") {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  }

  if (sortOrder === "highest") {
  return Math.abs(b.amount) - Math.abs(a.amount);
}

if (sortOrder === "lowest") {
  return Math.abs(a.amount) - Math.abs(b.amount);
}

  return 0;
});

const exportTransactionsToCSV = () => {
  const headers = [
    "Transaction ID",
    "Transaction Name",
    "Category",
    "Date",
    "Amount",
    "Status",
    "Type",
    "Account Type",
  ];



  const rows = sortedTransactions.map((transaction) => [
    transaction.id,
    transaction.name,
    transaction.category,
    transaction.date,
    formatCurrency(transaction.amount),
    transaction.status,
    transaction.type,
    transaction.accountType,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF", csvContent], {
  type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "nairaflow-transactions.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};



const exportMonthlyReportToCSV = () => {
  const reportPeriodLabel =
    reportPeriod === "monthly"
      ? `Monthly Report - ${new Date(`${reportMonth}-01T00:00:00`).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })}`
      : reportPeriod === "quarterly"
        ? `Quarterly Report - Q${selectedQuarter} ${selectedYear}`
        : `Annual Report - ${selectedYear}`;

  const rows: string[][] = [
    ["NairaFlow Financial Report"],
    ["Report Period", reportPeriodLabel],
    ["Account Type", filterAccount],
    [],
    ["FINANCIAL SUMMARY"],
    ["Metric", "Amount (NGN)"],
    ["Total Income", displayedIncome.toString()],
    ["Total Expenses", displayedExpenses.toString()],
    ["Net Balance", displayedNet.toString()],
    [],
    ["INCOME BREAKDOWN"],
    ["Category", "Amount (NGN)"],
    ...sortedIncomeCategories.map(([category, amount]) => [
      category,
      amount.toString(),
    ]),
    [],
    ["EXPENSE BREAKDOWN"],
    ["Category", "Amount (NGN)"],
    ...sortedExpenseCategories.map(([category, amount]) => [
      category,
      amount.toString(),
    ]),
    [],
    ["SIX-MONTH FINANCIAL HISTORY"],
    ["Month", "Income (NGN)", "Expenses (NGN)", "Net Balance (NGN)"],
    ...sixMonthReports.map((report) => [
      report.month,
      report.income.toString(),
      report.expenses.toString(),
      report.net.toString(),
    ]),
  ];

  const csvContent = rows
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `nairaflow-${reportPeriod}-report-${selectedYear}-${filterAccount.toLowerCase()}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

const normalizeDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return [
    parsedDate.getFullYear(),
    String(parsedDate.getMonth() + 1).padStart(2, "0"),
    String(parsedDate.getDate()).padStart(2, "0"),
  ].join("-");
};

const handleCSVImport = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];

  if (!file) return;

  setShowImportSummary(false);

  if (file.size === 0) {
  setImportMessage("The selected CSV file is empty.");
  event.target.value = "";
  return;
  }

  if (!file.name.toLowerCase().endsWith(".csv")) {
    setImportMessage("Invalid file type. Please select a CSV file.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = (e) => {
    const csvText = e.target?.result;

    if (typeof csvText !== "string") {
      setImportMessage("Unable to read the CSV file.");
      return;
    }

    if (!csvText.trim()) {
      setImportMessage("The selected CSV file is empty.");
      return;
    }
    
    const rows = csvText.trim().split(/\r?\n/);

    const headers = rows[0].split(",").map((header) =>
      header.replace(/^"|"$/g, "")
    );

  const requiredHeaders = [
  "Transaction ID",
  "Transaction Name",
  "Category",
  "Date",
  "Amount",
  "Status",
  "Type",
  ];

  const isValidCSV = requiredHeaders.every(
    (header) => headers.includes(header)
  );

  if (!isValidCSV) {
    setImportMessage(
      "Invalid CSV format. Please upload a valid NairaFlow transaction file."
    );
    return;
  }
  
const dataRows = rows.slice(1);

console.log("Headers:", headers);
console.log("Number of transaction rows:", dataRows.length);

const importedTransactions = dataRows
  .filter((row) => row.trim() !== "")
  .map((row) => {
    const values = parseCSVRow(row);

    const amount = Number(
      values[4]?.replace(/[₦,]/g, "")
    );

    const accountTypeIndex = headers.indexOf("Account Type");

    const accountType =
      accountTypeIndex === -1
        ? "personal"
        : values[accountTypeIndex]?.trim().toLowerCase() || "personal";

      return {
        id: Number(values[0]),
        name: values[1]?.trim(),
        category: values[2]?.trim(),
        date: values[3]?.trim(),
        amount,
        status: values[5]?.trim(),
        type: values[6]?.trim().toLowerCase() as "income" | "expense",
        accountType: accountType as "personal" | "business",
        };
  })
  
  .filter((transaction) => {
  return (
    Boolean(transaction.name) &&
    Boolean(transaction.category) &&
    Boolean(transaction.date) &&
    !Number.isNaN(new Date(transaction.date).getTime()) &&
    Number.isFinite(transaction.amount) &&
    ["Completed", "Pending"].includes(transaction.status) &&
    ["income", "expense"].includes(transaction.type)
    && ["personal", "business"].includes(transaction.accountType)
  );
});

const invalidCount = dataRows.filter(
  (row) => row.trim() !== ""
).length - importedTransactions.length;

setTransactions((prevTransactions) => {
  console.log("Existing count:", prevTransactions.length);
  console.log("Imported count:", importedTransactions.length);

  const existingTransactions = [...prevTransactions];

  let duplicateCount = 0;

  let nextId =
    Math.max(0, ...prevTransactions.map((transaction) => transaction.id)) + 1;

  const newTransactions = importedTransactions
    .filter((imported) => {
     const alreadyExists = existingTransactions.some((existing) => {
  const isMatch =
    existing.name.trim().toLowerCase() ===
      imported.name.trim().toLowerCase() &&
    existing.category.trim().toLowerCase() ===
      imported.category.trim().toLowerCase() &&
   normalizeDate(existing.date) === normalizeDate(imported.date) &&
    existing.amount === imported.amount;

  console.log(
  "Checking transaction:",
  JSON.stringify({
    existingName: existing.name,
    importedName: imported.name,
    existingDate: existing.date,
    importedDate: imported.date,
    existingAmount: existing.amount,
    importedAmount: imported.amount,
    isMatch,
  })
);

  return isMatch;
});

      if (alreadyExists) {
        duplicateCount++;
      }

      return !alreadyExists;
    })

    .map((transaction) => {
      const newTransaction = {
    ...transaction,
    id: nextId++,
    accountType: transaction.accountType || "personal",
  };
      existingTransactions.push(newTransaction);

      return newTransaction;
    });

  console.log("New transactions added:", newTransactions.length);

  setImportSummary({
  imported: newTransactions.length,
  rejected: invalidCount,
  duplicates: duplicateCount,
  });

  setShowImportSummary(true);

  if (newTransactions.length === 0 && invalidCount > 0) {
  setImportMessage(
    `${invalidCount} invalid transaction(s) rejected. No new transactions imported.`
  );
} else if (newTransactions.length === 0) {
  setImportMessage("All imported transactions already exist.");
} else if (invalidCount > 0) {
  setImportMessage(
    `${newTransactions.length} transaction(s) imported successfully. ${invalidCount} invalid transaction(s) rejected.`
  );
} else {
  setImportMessage(
    `${newTransactions.length} transaction(s) imported successfully.`
  );
}

  return [...prevTransactions, ...newTransactions];
});

setCurrentPage(1);
  };

  reader.readAsText(file);
};

const resetImportFeedback = () => {
  setImportMessage("");
  setShowImportSummary(false);
};

const parseCSVRow = (row: string) => {
  return row
    .match(/("([^"]|"")*"|[^,]+)(?=,|$)/g)
    ?.map((value) =>
      value
        .replace(/^"|"$/g, "")
        .replace(/""/g, '"')
    ) ?? [];
};




const itemsPerPage = 2;

const totalPages = Math.ceil(
  sortedTransactions.length / itemsPerPage
);

const startIndex = (currentPage - 1) * itemsPerPage;

const paginatedTransactions = sortedTransactions.slice(
  startIndex,
  startIndex + itemsPerPage
);

const accountTransactions = transactions.filter((transaction) =>
  filterAccount === "All" ||
  transaction.accountType === filterAccount
);  

const totalIncome = accountTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);


const totalExpenses = accountTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );


const totalBalance = totalIncome - totalExpenses;

const monthlyTransactions = transactions.filter((transaction) => {
  const transactionDate = new Date(transaction.date);

  const transactionMonth = [
    transactionDate.getFullYear(),
    String(transactionDate.getMonth() + 1).padStart(2, "0"),
  ].join("-");

  const matchesMonth = transactionMonth === reportMonth;

  const matchesAccount =
    filterAccount === "All" ||
    transaction.accountType === filterAccount;

  return matchesMonth && matchesAccount;
});

const monthlyIncome = monthlyTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);

const monthlyExpenses = monthlyTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );

const monthlyNet = monthlyIncome - monthlyExpenses;

// Determine the selected quarter
const selectedReportDate = reportMonth
  ? new Date(`${reportMonth}-01T00:00:00`)
  : null;

const selectedQuarter = selectedReportDate
  ? Math.floor(selectedReportDate.getMonth() / 3) + 1
  : null;

const selectedYear = selectedReportDate
  ? selectedReportDate.getFullYear()
  : null;

// Get transactions for the selected quarter
const quarterlyTransactions = transactions.filter((transaction) => {
  const transactionDate = new Date(transaction.date);

  const matchesQuarter =
    selectedQuarter !== null &&
    Math.floor(transactionDate.getMonth() / 3) + 1 === selectedQuarter;

  const matchesYear =
    selectedYear !== null &&
    transactionDate.getFullYear() === selectedYear;

  const matchesAccount =
    filterAccount === "All" ||
    transaction.accountType === filterAccount;

  return matchesQuarter && matchesYear && matchesAccount;
});

// Calculate quarterly income
const quarterlyIncome = quarterlyTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);

// Calculate quarterly expenses
const quarterlyExpenses = quarterlyTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );

// Calculate quarterly net balance
const quarterlyNet = quarterlyIncome - quarterlyExpenses;

// Get transactions for the selected year
const annualTransactions = transactions.filter((transaction) => {
  const transactionDate = new Date(transaction.date);

  const matchesYear =
    selectedYear !== null &&
    transactionDate.getFullYear() === selectedYear;

  const matchesAccount =
    filterAccount === "All" ||
    transaction.accountType === filterAccount;

  return matchesYear && matchesAccount;
});

// Calculate annual income
const annualIncome = annualTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);

// Calculate annual expenses
const annualExpenses = annualTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );

// Calculate annual net balance
const annualNet = annualIncome - annualExpenses;

// Transactions for the currently selected reporting period
const reportTransactions =
  reportPeriod === "monthly"
    ? monthlyTransactions
    : reportPeriod === "quarterly"
      ? quarterlyTransactions
      : annualTransactions;

// Select figures based on the reporting period
const displayedIncome =
  reportPeriod === "monthly"
    ? monthlyIncome
    : reportPeriod === "quarterly"
      ? quarterlyIncome
      : annualIncome;

const displayedExpenses =
  reportPeriod === "monthly"
    ? monthlyExpenses
    : reportPeriod === "quarterly"
      ? quarterlyExpenses
      : annualExpenses;

const displayedNet =
  reportPeriod === "monthly"
    ? monthlyNet
    : reportPeriod === "quarterly"
      ? quarterlyNet
      : annualNet;

const chartMaximum = Math.max(
  monthlyIncome,
  monthlyExpenses,
  1
);

const incomeBarWidth = (monthlyIncome / chartMaximum) * 100;

const expensesBarWidth =
  (monthlyExpenses / chartMaximum) * 100;

const sixMonthReports = reportMonth
  ? Array.from({ length: 6 }, (_, index) => {
      const selectedDate = new Date(
        `${reportMonth}-01T00:00:00`
      );

      selectedDate.setMonth(selectedDate.getMonth() - (5 - index));

      const year = selectedDate.getFullYear();
      const month = String(
        selectedDate.getMonth() + 1
      ).padStart(2, "0");

      const monthKey = `${year}-${month}`;

      const monthTransactions = transactions.filter((transaction) => {
        const transactionDate = new Date(transaction.date);

        const transactionKey = [
          transactionDate.getFullYear(),
          String(transactionDate.getMonth() + 1).padStart(2, "0"),
        ].join("-");

        const matchesMonth = transactionKey === monthKey;

        const matchesAccount =
          filterAccount === "All" ||
          transaction.accountType === filterAccount;

        return matchesMonth && matchesAccount;
      });

      const income = monthTransactions
        .filter((transaction) => transaction.amount > 0)
        .reduce((total, transaction) => total + transaction.amount, 0);

      const expenses = monthTransactions
        .filter((transaction) => transaction.amount < 0)
        .reduce(
          (total, transaction) => total + Math.abs(transaction.amount),
          0
        );

      return {
        month: selectedDate.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        income,
        expenses,
        net: income - expenses,
      };
    })
  : [];  

  const sixMonthMaximum = Math.max(
  ...sixMonthReports.flatMap((report) => [
    report.income,
    report.expenses,
  ]),
  1
);




const expensesByCategory = reportTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce((categories, transaction) => {
    const category = transaction.category;

    categories[category] =
      (categories[category] || 0) + Math.abs(transaction.amount);

    return categories;
  }, {} as Record<string, number>);

const sortedExpenseCategories = Object.entries(expensesByCategory)
  .sort((a, b) => b[1] - a[1]);



const incomeByCategory = reportTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((categories, transaction) => {
    const category = transaction.category;

    categories[category] =
      (categories[category] || 0) + transaction.amount;

    return categories;
  }, {} as Record<string, number>);

const sortedIncomeCategories = Object.entries(incomeByCategory)
  .sort((a, b) => b[1] - a[1]);  


const filteredIncome = filteredTransactions
  .filter((transaction) => transaction.amount > 0)
  .reduce((total, transaction) => total + transaction.amount, 0);

const filteredExpenses = filteredTransactions
  .filter((transaction) => transaction.amount < 0)
  .reduce(
    (total, transaction) => total + Math.abs(transaction.amount),
    0
  );

const filteredBalance = filteredIncome - filteredExpenses;

const filteredCount = filteredTransactions.length;

const isFiltering = searchTerm.trim() !== "" || filterType !== "All";

const handleEditTransaction = (transaction: Transaction) => {
  setEditingTransactionId(transaction.id);

  setNewTransaction({
    name: transaction.name,
    category: transaction.category,
    date: transaction.date,
    amount: Math.abs(transaction.amount).toString(),
    status: transaction.status,
    type: transaction.type,
    accountType: transaction.accountType,
  });

  setShowAddTransaction(true);
  setSelectedTransaction(null);
};

const handleDeleteTransaction = (transaction: Transaction) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${transaction.name}"?`
  );

  if (!confirmed) return;

  setTransactions((prevTransactions) =>
    prevTransactions.filter(
      (item) => item.id !== transaction.id
    )
  );

  if (selectedTransaction?.id === transaction.id) {
    setSelectedTransaction(null);
  }

  setCurrentPage(1);
};

const handleAddTransaction = (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

const newEntry: Transaction = {
    id: editingTransactionId ?? Math.max(0, ...transactions.map((transaction) => transaction.id)) + 1,
    name: newTransaction.name.trim(),
    category: newTransaction.category.trim(),
    date: newTransaction.date,
    amount:
      newTransaction.type === "expense"
        ? -Number(newTransaction.amount)
        : Number(newTransaction.amount),
    status: newTransaction.status,
    type: newTransaction.type as "income" | "expense",
    accountType: newTransaction.accountType as "personal" | "business",
  };

  setTransactions((prevTransactions) =>
  editingTransactionId !== null
    ? prevTransactions.map((transaction) =>
        transaction.id === editingTransactionId
          ? newEntry
          : transaction
      )
    : [newEntry, ...prevTransactions]
);

  setNewTransaction({
  name: "",
  category: "",
  date: "",
  amount: "",
  status: "Completed",
  type: "income",
  accountType: "personal",
});

  setEditingTransactionId(null);
  setShowAddTransaction(false);
  setCurrentPage(1);
};

const handleAddPayment = (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  const newEntry: Payment = {
    id: Math.max(0, ...payments.map((payment) => payment.id)) + 1,
    name: newPayment.name.trim(),
    amount:
      newPayment.type === "expense"
        ? -Number(newPayment.amount)
        : Number(newPayment.amount),
    date: newPayment.date,
    method: newPayment.method,
    type: newPayment.type,
    status: newPayment.status,
    accountType: newPayment.accountType,
  };

  setPayments((prevPayments) => [newEntry, ...prevPayments]);

  setNewPayment({
    name: "",
    amount: "",
    date: "",
    method: "Bank Transfer",
    type: "income",
    status: "completed",
    accountType: "personal",
  });

  setShowAddPayment(false);
};



const handleAddBudget = () => {
  if (
    !newBudget.category ||
    !newBudget.amount ||
    !newBudget.month ||
    Number(newBudget.amount) <= 0
  ) {
    alert("Please complete all budget fields with a valid amount.");
    return;
  }

  const budgetExists = budgets.some(
    (budget) =>
      budget.category === newBudget.category &&
      budget.month === newBudget.month &&
      budget.accountType === newBudget.accountType
  );

  if (budgetExists) {
    alert("A budget already exists for this category, month, and account.");
    return;
  }

  const budget: Budget = {
    id: Math.max(0, ...budgets.map((item) => item.id)) + 1,
    category: newBudget.category,
    amount: Number(newBudget.amount),
    month: newBudget.month,
    accountType: newBudget.accountType as "personal" | "business",
  };

  setBudgets((previousBudgets) => [...previousBudgets, budget]);

  setNewBudget({
    category: "",
    amount: "",
    month: "",
    accountType: "personal",
  });

  setShowAddBudget(false);
};


const handleAddSavingsGoal = () => {
  if (
    !newSavingsGoal.name.trim() ||
    !newSavingsGoal.targetAmount ||
    !newSavingsGoal.targetDate ||
    Number(newSavingsGoal.targetAmount) <= 0
  ) {
    alert("Please complete all savings goal fields with a valid target amount.");
    return;
  }

  const goalExists = savingsGoals.some(
    (goal) =>
      goal.name.trim().toLowerCase() ===
        newSavingsGoal.name.trim().toLowerCase() &&
      goal.accountType === newSavingsGoal.accountType
  );

  if (goalExists) {
    alert("A savings goal with this name already exists for this account.");
    return;
  }

  const goal: SavingsGoal = {
    id: Math.max(0, ...savingsGoals.map((item) => item.id)) + 1,
    name: newSavingsGoal.name.trim(),
    targetAmount: Number(newSavingsGoal.targetAmount),
    targetDate: newSavingsGoal.targetDate,
    accountType: newSavingsGoal.accountType as "personal" | "business",
  };

  setSavingsGoals((previousGoals) => [...previousGoals, goal]);

  setNewSavingsGoal({
    name: "",
    targetAmount: "",
    targetDate: "",
    accountType: selectedSavingsAccount,
  });

  setShowAddSavingsGoal(false);
};


const handleEditSavingsGoal = () => {
  if (
    editingSavingsGoalId === null ||
    !newSavingsGoal.name.trim() ||
    !newSavingsGoal.targetAmount ||
    !newSavingsGoal.targetDate ||
    Number(newSavingsGoal.targetAmount) <= 0
  ) {
    alert("Please complete all savings goal fields with a valid target amount.");
    return;
  }

  const duplicateGoal = savingsGoals.some(
    (goal) =>
      goal.id !== editingSavingsGoalId &&
      goal.name.trim().toLowerCase() ===
        newSavingsGoal.name.trim().toLowerCase() &&
      goal.accountType === newSavingsGoal.accountType
  );

  if (duplicateGoal) {
    alert("A savings goal with this name already exists for this account.");
    return;
  }

  setSavingsGoals((previousGoals) =>
    previousGoals.map((goal) =>
      goal.id === editingSavingsGoalId
        ? {
            ...goal,
            name: newSavingsGoal.name.trim(),
            targetAmount: Number(newSavingsGoal.targetAmount),
            targetDate: newSavingsGoal.targetDate,
            accountType: newSavingsGoal.accountType as
              | "personal"
              | "business",
          }
        : goal
    )
  );

  setEditingSavingsGoalId(null);

  setNewSavingsGoal({
    name: "",
    targetAmount: "",
    targetDate: "",
    accountType: selectedSavingsAccount,
  });

  setShowAddSavingsGoal(false);
};


const startEditingSavingsGoal = (goal: SavingsGoal) => {
  setEditingSavingsGoalId(goal.id);

  setNewSavingsGoal({
    name: goal.name,
    targetAmount: String(goal.targetAmount),
    targetDate: goal.targetDate,
    accountType: goal.accountType,
  });

  setShowAddSavingsGoal(true);
};

const startEditingContribution = (
  contribution: SavingsContribution
) => {
  setEditingContributionId(contribution.id);
  setSelectedContributionGoalId(contribution.goalId);

  setNewContribution({
    amount: String(contribution.amount),
    date: contribution.date,
    note: contribution.note,
  });

  setShowAddContribution(true);
};



const handleDeleteSavingsGoal = (goalId: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this savings goal and its contribution history?"
  );

  if (!confirmed) return;

  setSavingsGoals((previousGoals) =>
    previousGoals.filter((goal) => goal.id !== goalId)
  );

  setSavingsContributions((previousContributions) =>
    previousContributions.filter(
      (contribution) => contribution.goalId !== goalId
    )
  );
};


const handleAddContribution = () => {
  if (
    selectedContributionGoalId === null ||
    !newContribution.amount ||
    Number(newContribution.amount) <= 0 ||
    !newContribution.date
  ) {
    alert("Please enter a valid contribution amount and date.");
    return;
  }

  const goalExists = savingsGoals.some(
    (goal) => goal.id === selectedContributionGoalId
  );

  if (!goalExists) {
    alert("The selected savings goal could not be found.");
    return;
  }

  const contribution: SavingsContribution = {
    id:
      Math.max(0, ...savingsContributions.map((item) => item.id)) + 1,
    goalId: selectedContributionGoalId,
    amount: Number(newContribution.amount),
    date: newContribution.date,
    note: newContribution.note.trim(),
  };

  setSavingsContributions((previousContributions) => [
    ...previousContributions,
    contribution,
  ]);

  setNewContribution({
    amount: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });

  setSelectedContributionGoalId(null);
  setShowAddContribution(false);
};

const handleEditContribution = () => {
  if (
    editingContributionId === null ||
    !newContribution.amount ||
    Number(newContribution.amount) <= 0 ||
    !newContribution.date
  ) {
    alert("Please enter a valid contribution amount and date.");
    return;
  }

  setSavingsContributions((previousContributions) =>
    previousContributions.map((contribution) =>
      contribution.id === editingContributionId
        ? {
            ...contribution,
            amount: Number(newContribution.amount),
            date: newContribution.date,
            note: newContribution.note.trim(),
          }
        : contribution
    )
  );

  setEditingContributionId(null);
  setSelectedContributionGoalId(null);

  setNewContribution({
    amount: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });

  setShowAddContribution(false);
};

const handleDeleteContribution = (contributionId: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this contribution?"
  );

  if (!confirmed) return;

  setSavingsContributions((previousContributions) =>
    previousContributions.filter(
      (contribution) => contribution.id !== contributionId
    )
  );
};


const handleEditBudget = () => {
  if (
    editingBudgetId === null ||
    !newBudget.category.trim() ||
    !newBudget.amount ||
    !newBudget.month ||
    Number(newBudget.amount) <= 0
  ) {
    alert("Please complete all budget fields with a valid amount.");
    return;
  }

  setBudgets((previousBudgets) =>
    previousBudgets.map((budget) =>
      budget.id === editingBudgetId
        ? {
            ...budget,
            category: newBudget.category.trim(),
            amount: Number(newBudget.amount),
            month: newBudget.month,
            accountType: newBudget.accountType as "personal" | "business",
          }
        : budget
    )
  );

  setEditingBudgetId(null);
  setNewBudget({
    category: "",
    amount: "",
    month: "",
    accountType: "personal",
  });
  setShowAddBudget(false);
};

const startEditingBudget = (budget: Budget) => {
  setEditingBudgetId(budget.id);

  setNewBudget({
    category: budget.category,
    amount: String(budget.amount),
    month: budget.month,
    accountType: budget.accountType,
  });

  setShowAddBudget(true);
};

const handleDeleteBudget = (budgetId: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this budget?"
  );

  if (!confirmed) return;

  setBudgets((previousBudgets) =>
    previousBudgets.filter((budget) => budget.id !== budgetId)
  );
};


    
const summaryCards: {
  title: string;
  value: string;
  variant: "dark" | "income" | "expense";
  icon: string;
  description: string;
}[] = [
  {
    title: "Total Income",
    value: formatCurrency(totalIncome),
    variant: "income",
    icon: "↙",
    description: "Money received",
  },
  {
    title: "Total Expenses",
    value: formatCurrency(totalExpenses),
    variant: "expense",
    icon: "↗",
    description: "Money spent",
  },
  {
  title: "Total Balance",
  value: formatCurrency(totalBalance),
  variant: "dark",
  icon: "₦",
  description: "Current account balance",
},
];
  

 


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <aside className="flex w-full flex-col bg-slate-950 p-6 text-white md:min-h-screen md:w-64">
        <a href="#" className="mb-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-xl font-black text-slate-950">
            N
          </span>
          <span className="text-2xl font-bold tracking-tight">
            NairaFlow
          </span>
        </a>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>
        
        <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col">
          {navigation.map((item) => (
            <a
              key={item.name}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveSection(item.name);
              }}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                activeSection === item.name
                  ? "bg-emerald-400 text-slate-950"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>


        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-4 md:mt-auto">
          <p className="text-sm font-semibold">Need help?</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Your financial workspace, organized in one place.
          </p>
          <button className="mt-4 w-full rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700">
            Contact Support
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
             {activeSection === "Dashboard" ? (
          <>
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Saturday, October 24, 2026</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {filterAccount === "All"
                ? "All Accounts Overview"
                : filterAccount === "personal"
                  ? "Personal Finance Overview"
                  : "Business Finance Overview"}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Here&apos;s your financial overview.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="rounded-xl border border-slate-200 bg-white p-3 hover:bg-slate-100"
            >
              ♧
            </button>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800">
              AA
            </div>
          </div>
        </header>

        <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          
          {summaryCards.map((card) => (
            <SummaryCard
              key={card.variant}
              title={card.title}
              value={card.value}
              variant={card.variant}
              icon={card.icon}
              description={card.description}
            />
          ))}

        </section>
                
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Budget Management
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Plan your spending and monitor budgets for your personal and business accounts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">

              <input
                  type="month"
                  value={selectedBudgetMonth}
                  onChange={(e) => setSelectedBudgetMonth(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-emerald-500"
                />

              <button
                type="button"
                onClick={() => setSelectedBudgetAccount("personal")}
                className={`rounded-xl px-4 py-2 text-sm font-medium ${
                  selectedBudgetAccount === "personal"
                    ? "bg-emerald-600 text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Personal
              </button>

              <button
                type="button"
                onClick={() => setSelectedBudgetAccount("business")}
                className={`rounded-xl px-4 py-2 text-sm font-medium ${
                  selectedBudgetAccount === "business"
                    ? "bg-emerald-600 text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Business
              </button>

              <button
                type="button"
                onClick={() => setShowAddBudget(true)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                + Add Budget
              </button>
            </div>
          </div>

          {/* Monthly Budget Summary */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Total Budget</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">
                {formatCurrency(totalBudgetAmount)}
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Total Spent</p>
              <h3 className="mt-2 text-xl font-bold text-red-600">
                {formatCurrency(totalBudgetSpent)}
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Total Remaining</p>
              <h3 className={`mt-2 text-xl font-bold ${
                totalBudgetRemaining < 0 ? "text-red-600" : "text-emerald-600"
              }`}>
                {formatCurrency(totalBudgetRemaining)}
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Budget Utilization</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">
                {totalBudgetPercentage.toFixed(1)}%
              </h3>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full rounded-full ${
                    totalBudgetPercentage >= 100
                      ? "bg-red-500"
                      : totalBudgetPercentage >= 80
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                  }`}
                  style={{
                    width: `${Math.min(totalBudgetPercentage, 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>


          {/* Budget Analytics */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Budget Analytics
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Compare your planned budgets with actual spending by category.
                </p>
              </div>

              {filteredBudgets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
                  <p className="font-medium text-gray-700">
                    No budget data available
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Create a budget for this month to view your analytics.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredBudgets.map((budget) => {
                    const spent = getBudgetSpent(budget);
                    const percentage = getBudgetPercentage(budget);

                    return (
                      <div key={budget.id}>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-gray-800">
                            {budget.category}
                          </span>

                          <span className="text-sm text-gray-500">
                            {percentage.toFixed(1)}% spent
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`h-full rounded-full transition-all ${
                              percentage >= 100
                                ? "bg-red-500"
                                : percentage >= 80
                                  ? "bg-amber-500"
                                  : "bg-emerald-500"
                            }`}
                            style={{
                              width: `${Math.min(percentage, 100)}%`,
                            }}
                          />
                        </div>

                        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-gray-500">
                          <span>
                            Spent: {formatCurrency(spent)}
                          </span>

                          <span>
                            Budget: {formatCurrency(budget.amount)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>


            {/* Spending Insights */}
            <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Spending Insights
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Understand where your money goes this month.
                </p>
              </div>

              {spendingInsights.length === 0 ? (
                <div className="rounded-xl bg-gray-50 p-6 text-center">
                  <p className="text-sm text-gray-500">
                    No expense data available for this account and month.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-gray-50 p-4">
                      <p className="text-sm text-gray-500">
                        Total Monthly Spending
                      </p>
                      <h4 className="mt-2 text-2xl font-bold text-gray-900">
                        {formatCurrency(totalInsightExpenses)}
                      </h4>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-4">
                      <p className="text-sm text-gray-500">
                        Highest Spending Category
                      </p>
                      <h4 className="mt-2 text-xl font-bold text-gray-900">
                        {topSpendingCategory?.category}
                      </h4>
                      <p className="mt-1 text-sm text-gray-500">
                        {formatCurrency(topSpendingCategory?.amount ?? 0)}
                        {" "}({topSpendingPercentage.toFixed(1)}% of spending)
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-4 text-sm font-semibold text-gray-800">
                      Spending by Category
                    </h4>

                    <div className="space-y-4">
                      {spendingInsights.map((item) => {
                        const percentage =
                          totalInsightExpenses > 0
                            ? (item.amount / totalInsightExpenses) * 100
                            : 0;

                        return (
                          <div key={item.category.toLowerCase()}>
                            <div className="mb-2 flex items-center justify-between gap-3">
                              <span className="text-sm font-medium text-gray-700">
                                {item.category}
                              </span>

                              <div className="text-right">
                                <span className="text-sm font-semibold text-gray-900">
                                  {formatCurrency(item.amount)}
                                </span>
                                <span className="ml-2 text-xs text-gray-500">
                                  {percentage.toFixed(1)}%
                                </span>
                              </div>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                              <div
                                className="h-full rounded-full bg-emerald-500"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>


          {/* Budget Form */}
          {showAddBudget && (
            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                {editingBudgetId !== null ? "Edit Budget" : "Create New Budget"}
              </h3>

              <p className="text-sm text-gray-500">
                Set a spending limit for a category in your selected account.
              </p>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Budget Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Food, Transport, Utilities"
                  value={newBudget.category}
                  onChange={(e) =>
                    setNewBudget({ ...newBudget, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Budget Amount (₦)
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 50000"
                  value={newBudget.amount}
                  onChange={(e) =>
                    setNewBudget({ ...newBudget, amount: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Budget Month
                </label>
                <input
                  type="month"
                  value={newBudget.month}
                  onChange={(e) =>
                    setNewBudget({ ...newBudget, month: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Account Type
                </label>
                <select
                  value={newBudget.accountType}
                  onChange={(e) =>
                    setNewBudget({
                      ...newBudget,
                      accountType: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="personal">Personal</option>
                  <option value="business">Business</option>
                </select>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={
                    editingBudgetId !== null
                      ? handleEditBudget
                      : handleAddBudget
                  }
                  className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  {editingBudgetId !== null ? "Save Changes" : "Create Budget"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAddBudget(false);
                    setEditingBudgetId(null);
                    setNewBudget({
                      category: "",
                      amount: "",
                      month: "",
                      accountType: "personal",
                    });
                  }}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Budget Cards */}
          <div className="mt-6">
            {filteredBudgets.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
                <h3 className="font-semibold text-gray-700">
                  No budgets created yet
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Create a budget to start tracking your spending.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredBudgets.map((budget) => {
                  const spent = getBudgetSpent(budget);
                  const remaining = getBudgetRemaining(budget);
                  const percentage = getBudgetPercentage(budget);
                  const progress = Math.min(percentage, 100);

                  return (
                    <div
                      key={budget.id}
                      className="rounded-xl border border-gray-200 p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {budget.category}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            {budget.month}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            percentage >= 100
                              ? "bg-red-100 text-red-700"
                              : percentage >= 80
                                ? "bg-amber-100 text-amber-700"
                                : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {percentage.toFixed(1)}% used
                        </span>

                        <button
                          type="button"
                          onClick={() => startEditingBudget(budget)}
                          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteBudget(budget.id)}
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                        >
                          Delete
                        </button>

                      </div>

                      <div className="mt-5">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Spent</span>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(spent)}
                          </span>
                        </div>

                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`h-full rounded-full ${
                              percentage >= 100
                                ? "bg-red-500"
                                : percentage >= 80
                                  ? "bg-amber-500"
                                  : "bg-emerald-500"
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        {percentage >= 100 ? (
                            <p className="mt-3 text-sm font-medium text-red-600">
                              Budget exceeded! Your {budget.category} spending has reached its limit.
                            </p>
                          ) : percentage >= 80 ? (
                            <p className="mt-3 text-sm font-medium text-amber-600">
                              Warning: You have used {percentage.toFixed(1)}% of your{" "}
                              {budget.category} budget.
                            </p>
                          ) : null}

                        <div className="mt-4 flex justify-between text-sm">
                          <div>
                            <p className="text-gray-500">Budget limit</p>
                            <p className="mt-1 font-semibold text-gray-900">
                              {formatCurrency(budget.amount)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-gray-500">
                              {remaining < 0 ? "Over budget" : "Remaining"}
                            </p>
                            <p
                              className={`mt-1 font-semibold ${
                                remaining < 0 ? "text-red-600" : "text-emerald-600"
                              }`}
                            >
                              {formatCurrency(Math.abs(remaining))}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>


        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
            <div>
              <h2 className="text-lg font-bold">Recent Transactions</h2>
              <p className="mt-1 text-sm text-slate-500">
                Track your latest financial activity.
              </p>
            </div>


            <div className="flex flex-wrap gap-3">

              <input
                type="search"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => {
                  resetImportFeedback();
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-emerald-500 sm:w-56"
                aria-label="Search transactions"
              />
              

              <select
                value={filterType}
                onChange={(e) => {
                  resetImportFeedback();
                  setFilterType(e.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-500"
                aria-label="Filter transactions by type"
              >
                <option value="All">All transactions</option>
                <option value="Income">Income</option>
                <option value="Expense">Expenses</option>
              </select>

              <select
              value={filterAccount}
              onChange={(e) => {
                resetImportFeedback();
                setFilterAccount(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-500"
              aria-label="Filter transactions by account"
            >
              <option value="All">All Accounts</option>
              <option value="personal">Personal</option>
              <option value="business">Business</option>
            </select>
 
            <button
              type="button"
              onClick={clearSearchAndFilters}
             disabled={
                searchTerm === "" &&
                filterType === "All" &&
                dateRange === "all" &&
                filterAccount === "All" 
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear Search & Filters
            </button>

            <select
              value={sortOrder}
              onChange={(e) => {
                resetImportFeedback();
                setSortOrder(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => {
                resetImportFeedback();
                setDateRange(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="month">This Month</option>
              <option value="custom">Custom Date Range</option>
            </select>

            {dateRange === "custom" && (
                <>
                  <input
                    type="date"
                    value={startDate}
                   onChange={(e) => {
                    resetImportFeedback();
                    setStartDate(e.target.value);
                    setCurrentPage(1);
                  }}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700"
                  />

                  <input
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(e) => {
                      resetImportFeedback();
                      setEndDate(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700"
                  />
                </>
              )}

              <button
                type="button"
               onClick={() => {
                console.log("Add Transaction button clicked");
                setShowAddTransaction(true);
              }}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                + Add Transaction
              </button>

              <button
                type="button"
                onClick={exportTransactionsToCSV}
                disabled={sortedTransactions.length === 0}
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Export Transactions
              </button>

              <label className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
                Import Transactions

                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCSVImport}
                  className="hidden"
                />
              </label>



            </div> 
            
          </div>

          {importMessage && (
                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                  {importMessage}
                </div>
              )}

              
              {showImportSummary && (
               <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Import Summary
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-sm text-emerald-700">Imported</p>
                    <p className="mt-2 text-2xl font-bold text-emerald-700">
                      {importSummary.imported}
                    </p>
                  </div>

                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-sm text-red-700">Rejected</p>
                    <p className="mt-2 text-2xl font-bold text-red-700">
                      {importSummary.rejected}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50 p-4">
                    <p className="text-sm text-amber-700">Duplicates</p>
                    <p className="mt-2 text-2xl font-bold text-amber-700">
                      {importSummary.duplicates}
                    </p>
                  </div>
                </div>
              </div> )}


             
{isFiltering && (
  <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4">
      <h2 className="text-lg font-bold text-slate-900">
        Search Results Summary
      </h2>

        {filteredCount === 0 && (
        <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          No transactions match your search or selected filter.
          Try another search or clear your filters.
        </p>
      )}

      <p className="mt-1 text-sm text-slate-500">
        Financial totals for your matching transactions
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div>
        <p className="text-sm text-slate-500">Matching Income</p>
        <p className="mt-1 text-lg font-bold text-emerald-600">
          {formatCurrency(filteredIncome)}
        </p>
      </div>

      <div>
        <p className="text-sm text-slate-500">Matching Expenses</p>
        <p className="mt-1 text-lg font-bold text-rose-600">
          {formatCurrency(filteredExpenses)}
        </p>
      </div>

                <div>
                  <p className="text-sm text-slate-500">Net Amount</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {formatCurrency(filteredBalance)}
                  </p>
                </div>

                  <div>
                    <p className="text-sm text-slate-500">Matching Transactions</p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      {filteredCount}
                    </p>
                  </div>
                </div>
              </div>
            )}

          
            <TransactionTable
              transactions={paginatedTransactions}
              onSelectTransaction={setSelectedTransaction}
              onEditTransaction={handleEditTransaction}
              onDeleteTransaction={handleDeleteTransaction}
            />
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
  <p className="text-sm text-slate-500">
    {filteredTransactions.length === 0
      ? "No transactions found"
      : `Showing ${startIndex + 1}–${Math.min(
          startIndex + itemsPerPage,
          filteredTransactions.length
        )} of ${filteredTransactions.length} transactions`}
  </p>

  <div className="flex items-center gap-2">
    <button
      onClick={() =>
        setCurrentPage((page) => Math.max(1, page - 1))
      }
      disabled={currentPage === 1 || totalPages === 0}
      className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Previous
    </button>

    <span className="px-2 text-sm text-slate-600">
      Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
    </span>

              <button
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage >= totalPages || totalPages === 0}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>

          <p className="px-6 pb-4 text-xs text-slate-500">
            Sample data for portfolio demonstration. No real bank accounts or
            payments are connected.
          </p>


  </section>

        
{selectedTransaction && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    onClick={() => setSelectedTransaction(null)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="transaction-detail-title"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Transaction details
          </p>
          <h2
            id="transaction-detail-title"
            className="mt-2 text-xl font-bold"
          >
            {selectedTransaction.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {selectedTransaction.date}
          </p>
        </div>

        <button
          onClick={() => setSelectedTransaction(null)}
          aria-label="Close transaction details"
          className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
        >
          ✕
        </button>
      </div>

      <div className="my-6 rounded-xl bg-slate-50 p-5">
        <p className="text-sm text-slate-500">Transaction amount</p>
        <p
          className={`mt-2 text-3xl font-bold ${
            selectedTransaction.amount > 0
              ? "text-emerald-700"
              : "text-slate-900"
          }`}
        >
          {selectedTransaction.amount > 0 ? "+" : "-"}
          {formatCurrency(Math.abs(selectedTransaction.amount))}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between gap-4">
          <span className="text-sm text-slate-500">Reference</span>
          <span className="text-sm font-semibold">
            NF-{String(selectedTransaction.id).padStart(6, "0")}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-sm text-slate-500">Category</span>
          <span className="text-sm font-semibold">
            {selectedTransaction.category}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-sm text-slate-500">Type</span>
          <span className="text-sm font-semibold capitalize">
            {selectedTransaction.type}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-sm text-slate-500">Status</span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              selectedTransaction.status === "Completed"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {selectedTransaction.status}
          </span>
        </div>
      </div>

      <button
        onClick={() => setSelectedTransaction(null)}
        className="mt-7 w-full rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800"
      >
        Close details
      </button>
    </div>
  </div>
)}


  </>
) : activeSection === "Savings Goals" ? (
  <div>
    {/* Savings Goals Header */}
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Savings Goals
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Create savings targets, record contributions and track your progress.
        </p>
      </div>

      <button
        onClick={() => setShowAddSavingsGoal(true)}
        className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
      >
        + Create Savings Goal
      </button>
    </div>

    {/* Account Selector */}
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="font-semibold text-slate-900">
          Savings Account
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Choose which savings goals you want to manage.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setSelectedSavingsAccount("personal")}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            selectedSavingsAccount === "personal"
              ? "bg-emerald-500 text-slate-950"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Personal
        </button>

        <button
          onClick={() => setSelectedSavingsAccount("business")}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            selectedSavingsAccount === "business"
              ? "bg-emerald-500 text-slate-950"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Business
        </button>
      </div>
    </div>
        {/* Savings Summary */}
    <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      {/* Total Target */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Total Savings Target
        </p>

        <h3 className="mt-3 text-2xl font-bold text-slate-900">
          {formatCurrency(totalSavingsTarget)}
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Combined target amounts
        </p>
      </div>

      {/* Actual Savings */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Actual Savings
        </p>

        <h3 className="mt-3 text-2xl font-bold text-emerald-600">
          {formatCurrency(totalActualSavings)}
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Total contributions recorded
        </p>
      </div>

      {/* Remaining */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Remaining Amount
        </p>

        <h3 className="mt-3 text-2xl font-bold text-amber-600">
          {formatCurrency(totalSavingsRemaining)}
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Amount needed to reach targets
        </p>
      </div>

      {/* Variance */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Excess Savings
        </p>

        <h3 className="mt-3 text-2xl font-bold text-blue-600">
          {formatCurrency(totalSavingsVariance)}
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Amount saved above targets
        </p>
      </div>

    </div>

        {/* Savings Goals Progress */}
    <div className="mb-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Your Savings Goals
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your savings targets and contribution progress.
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
          {filteredSavingsGoals.length} Goals
        </span>
      </div>

      {filteredSavingsGoals.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div className="mb-3 text-4xl">🎯</div>

          <h3 className="text-lg font-semibold text-slate-900">
            No savings goals yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Start by creating a savings target for your{" "}
            {selectedSavingsAccount} account.
          </p>

          <button
            onClick={() => setShowAddSavingsGoal(true)}
            className="mt-5 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            + Create Your First Goal
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredSavingsGoals.map((goal) => {
            const saved = getSavingsGoalTotal(goal);
            const remaining = getSavingsGoalRemaining(goal);
            const percentage = getSavingsGoalPercentage(goal);

            return (
              <div
                key={goal.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {goal.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Target date: {goal.targetDate}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {percentage.toFixed(1)}%
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Target Amount</p>
                    <p className="mt-1 font-bold text-slate-900">
                      {formatCurrency(goal.targetAmount)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Amount Saved</p>
                    <p className="mt-1 font-bold text-emerald-600">
                      {formatCurrency(saved)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Remaining</p>
                    <p className="mt-1 font-bold text-amber-600">
                      {formatCurrency(remaining)}
                    </p>
                  </div>


                  <div>
                    <p className="text-xs text-slate-500">Excess Savings</p>
                    <p className="mt-1 font-bold text-blue-600">
                      {formatCurrency(getSavingsGoalVariance(goal))}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-xs text-slate-500">
                    <span>Progress</span>
                    <span>{percentage.toFixed(1)}%</span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${
                        percentage >= 100
                          ? "bg-blue-500"
                          : "bg-emerald-500"
                      }`}
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Savings Goal Actions */}
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => startEditingSavingsGoal(goal)}
                    className="flex-1 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    Edit Goal
                  </button>

                  <button
                    onClick={() => handleDeleteSavingsGoal(goal.id)}
                    className="flex-1 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    Delete Goal
                  </button>
                </div>

                {/* Contribution History */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Contribution History
                  </h3>

                  {savingsContributions.filter(
                    (contribution) => contribution.goalId === goal.id
                  ).length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No contributions recorded yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {savingsContributions
                        .filter((contribution) => contribution.goalId === goal.id)
                        .sort(
                          (a, b) =>
                            new Date(b.date).getTime() - new Date(a.date).getTime()
                        )
                        .map((contribution) => (
                          <div
                            key={contribution.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                {contribution.note || "Savings Contribution"}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {new Date(
                                  `${contribution.date}T00:00:00`
                                ).toLocaleDateString("en-GB")}
                              </p>
                            </div>

                            <div className="flex items-center gap-3">
                              <p className="text-sm font-bold text-emerald-600">
                                +{formatCurrency(contribution.amount)}
                              </p>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => startEditingContribution(contribution)}
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                              >
                                Edit
                              </button>

                              <button
                                onClick={() => handleDeleteContribution(contribution.id)}
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                              >
                                Delete
                              </button>
                            </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => {
                    setSelectedContributionGoalId(goal.id);
                    setShowAddContribution(true);
                  }}
                  className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  + Add Contribution
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>


{/* Create / Edit Savings Goal Form */}
{showAddSavingsGoal && (
  <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          {editingSavingsGoalId !== null
            ? "Edit Savings Goal"
            : "Create Savings Goal"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Define your savings target and deadline.
        </p>
      </div>

      <button
        onClick={() => {
          setShowAddSavingsGoal(false);
          setEditingSavingsGoalId(null);
          setNewSavingsGoal({
            name: "",
            targetAmount: "",
            targetDate: "",
            accountType: selectedSavingsAccount,
          });
        }}
        className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
      >
        ✕
      </button>
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Savings Goal Name
        </label>
        <input
          type="text"
          value={newSavingsGoal.name}
          onChange={(e) =>
            setNewSavingsGoal({
              ...newSavingsGoal,
              name: e.target.value,
            })
          }
          placeholder="e.g. Emergency Fund"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Target Amount (₦)
        </label>
        <input
          type="number"
          min="1"
          value={newSavingsGoal.targetAmount}
          onChange={(e) =>
            setNewSavingsGoal({
              ...newSavingsGoal,
              targetAmount: e.target.value,
            })
          }
          placeholder="e.g. 500000"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Target Date
        </label>
        <input
          type="date"
          value={newSavingsGoal.targetDate}
          onChange={(e) =>
            setNewSavingsGoal({
              ...newSavingsGoal,
              targetDate: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Account Type
        </label>
        <select
          value={newSavingsGoal.accountType}
          onChange={(e) =>
            setNewSavingsGoal({
              ...newSavingsGoal,
              accountType: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
        >
          <option value="personal">Personal</option>
          <option value="business">Business</option>
        </select>
      </div>
    </div>

    <div className="mt-6 flex flex-wrap justify-end gap-3">
      <button
        onClick={() => {
          setShowAddSavingsGoal(false);
          setEditingSavingsGoalId(null);
          setNewSavingsGoal({
            name: "",
            targetAmount: "",
            targetDate: "",
            accountType: selectedSavingsAccount,
          });
        }}
        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
      >
        Cancel
      </button>

      <button
        onClick={
          editingSavingsGoalId !== null
            ? handleEditSavingsGoal
            : handleAddSavingsGoal
        }
        className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
      >
        {editingSavingsGoalId !== null ? "Save Changes" : "Create Goal"}
      </button>
    </div>
  </div>
)}

{/* Add Savings Contribution Form */}
{showAddContribution && (
  <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="mb-5">
      <h2 className="text-lg font-bold text-slate-900">
        Add Savings Contribution
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Record money added towards your savings goal.
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Contribution Amount (₦)
        </label>
        <input
          type="number"
          min="1"
          value={newContribution.amount}
          onChange={(e) =>
            setNewContribution({
              ...newContribution,
              amount: e.target.value,
            })
          }
          placeholder="e.g. 50000"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Contribution Date
        </label>
        <input
          type="date"
          value={newContribution.date}
          onChange={(e) =>
            setNewContribution({
              ...newContribution,
              date: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Note (Optional)
        </label>
        <input
          type="text"
          value={newContribution.note}
          onChange={(e) =>
            setNewContribution({
              ...newContribution,
              note: e.target.value,
            })
          }
          placeholder="e.g. Monthly savings"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      </div>
    </div>

    <div className="mt-6 flex flex-wrap gap-3">
      <button
        onClick={
          editingContributionId !== null
            ? handleEditContribution
            : handleAddContribution
        }
        className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
      >
        {editingContributionId !== null
          ? "Save Changes"
          : "Save Contribution"}
      </button>

      <button
        onClick={() => {
          setShowAddContribution(false);
          setSelectedContributionGoalId(null);
          setEditingContributionId(null);

          setNewContribution({
            amount: "",
            date: new Date().toISOString().split("T")[0],
            note: "",
          });
        }}
        className="rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-200"
      >
        Cancel
      </button>
    </div>
  </div>
)}

  </div>

  ) : activeSection === "Transactions" ? (
  <div>
    <div className="mb-8">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        Transactions
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        View, manage and track all your financial transactions.
      </p>
    </div>

    {/* Transaction Actions */}
    <div className="mb-6 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => setShowAddTransaction(true)}
        className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        + Add Transaction
      </button>

      <button
        type="button"
        onClick={exportTransactionsToCSV}
        disabled={sortedTransactions.length === 0}
        className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Export Transactions
      </button>

      <label className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
        Import Transactions

        <input
          type="file"
          accept=".csv,text/csv"
          onChange={handleCSVImport}
          className="hidden"
        />
      </label>
    </div>

    {/* Transaction Summary */}
    <div className="mb-6 grid gap-5 sm:grid-cols-3">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Transactions</p>
        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          {filteredTransactions.length}
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Income</p>
        <h2 className="mt-2 text-2xl font-bold text-emerald-600">
          {formatCurrency(
            filteredTransactions
              .filter((transaction) => transaction.amount > 0)
              .reduce((total, transaction) => total + transaction.amount, 0)
          )}
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Expenses</p>
        <h2 className="mt-2 text-2xl font-bold text-red-600">
          {formatCurrency(
            filteredTransactions
              .filter((transaction) => transaction.amount < 0)
              .reduce(
                (total, transaction) => total + Math.abs(transaction.amount),
                0
              )
          )}
        </h2>
      </div>
    </div>


    {/* Transaction Search */}
    <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-gray-900">
            Transaction History
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Search your financial records by name or category.
          </p>
        </div>

        <select
          value={filterAccount}
          onChange={(e) => {
            setFilterAccount(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 sm:w-auto"
          aria-label="Filter transactions by account"
        >
          <option value="All">All Accounts</option>
          <option value="personal">Personal</option>
          <option value="business">Business</option>
        </select>

        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 sm:w-auto"
          aria-label="Filter transactions by type"
        >
          <option value="All">All transactions</option>
          <option value="Income">Income</option>
          <option value="Expense">Expenses</option>
        </select>

        {/* Date Range Filter */}
          <select
            value={dateRange}
            onChange={(e) => {
              setDateRange(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-emerald-500 sm:w-auto"
            aria-label="Filter transactions by date"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="month">This Month</option>
            <option value="custom">Custom Date Range</option>
          </select>

          {/* Transaction Sorting */}
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-emerald-500 sm:w-auto"
            aria-label="Sort transactions"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>

          {/* Custom Date Inputs */}
          {dateRange === "custom" && (
            <>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-gray-700 sm:w-auto"
                aria-label="Start date"
              />

              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-gray-700 sm:w-auto"
                aria-label="End date"
              />
            </>
          )}

        <input
          type="search"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 sm:w-72"
          aria-label="Search transactions"
        />
      </div>
    </div>

    {/* Existing Transaction Table */}
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <TransactionTable
        transactions={paginatedTransactions}
        onSelectTransaction={setSelectedTransaction}
        onEditTransaction={handleEditTransaction}
        onDeleteTransaction={handleDeleteTransaction}
      />

      {/* Transactions Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
        <p className="text-sm text-slate-500">
          {filteredTransactions.length === 0
            ? "No transactions found"
            : `Showing ${startIndex + 1}–${Math.min(
                startIndex + itemsPerPage,
                filteredTransactions.length
              )} of ${filteredTransactions.length} transactions`}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            disabled={currentPage === 1 || totalPages === 0}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="px-2 text-sm text-slate-600">
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            disabled={currentPage >= totalPages || totalPages === 0}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
        ) : activeSection === "Cash Flow" ? (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Cash Flow Management
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Monitor money coming in, money going out and your overall cash flow.
              </p>
            </div>

            {/* Cash Flow Filters */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div>
                <h2 className="font-semibold text-gray-900">
                  Cash Flow Filters
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Select an account and reporting month.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <select
                  value={selectedCashFlowAccount}
                  onChange={(e) =>
                    setSelectedCashFlowAccount(
                      e.target.value as "all" | "personal" | "business"
                    )
                  }
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                >
                  <option value="all">All Accounts</option>
                  <option value="personal">Personal</option>
                  <option value="business">Business</option>
                </select>

                <input
                  type="month"
                  value={cashFlowMonth}
                  onChange={(e) => setCashFlowMonth(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Cash Flow Summary Cards */}
      <div className="mb-8 grid gap-5 md:grid-cols-3">
        {/* Cash Inflow */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Total Cash Inflow
            </p>
            <span className="rounded-xl bg-emerald-50 p-3 text-xl">
              ↗
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-emerald-600">
            {formatCurrency(totalCashInflow)}
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Money received during the selected month
          </p>
        </div>

        {/* Cash Outflow */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Total Cash Outflow
            </p>
            <span className="rounded-xl bg-red-50 p-3 text-xl">
              ↘
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-red-600">
            {formatCurrency(totalCashOutflow)}
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Money spent during the selected month
          </p>
        </div>

          {/* Net Cash Flow */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Net Cash Flow
              </p>
              <span className="rounded-xl bg-blue-50 p-3 text-xl">
                ₦
              </span>
            </div>

            <h2
              className={`mt-4 text-2xl font-bold ${
                netCashFlow >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {formatCurrency(netCashFlow)}
            </h2>

            <p className="mt-2 text-xs text-gray-500">
              Cash inflow minus cash outflow
            </p>
          </div>
        </div>

        {/* Cash Flow Trends */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              Cash Flow Trends
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Compare your monthly cash inflows and outflows over six months.
            </p>
          </div>

          {/* Chart Legend */}
          <div className="mb-6 flex flex-wrap gap-5 text-sm">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-emerald-500"></span>
              Cash Inflow
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-red-500"></span>
              Cash Outflow
            </div>
          </div>

          {/* Chart */}
          <div className="space-y-6">
            {sixMonthCashFlow.map((item) => (
              <div key={item.month}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">
                    {item.month}
                  </span>

                  <span
                    className={`text-sm font-semibold ${
                      item.net >= 0 ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    Net: {formatCurrency(item.net)}
                  </span>
                </div>

                {/* Inflow Bar */}
                <div className="mb-2 flex items-center gap-3">
                  <span className="w-16 text-xs text-gray-500">Inflow</span>

                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{
                        width: `${(item.inflow / cashFlowChartMaximum) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <span className="w-28 text-right text-xs text-gray-600">
                    {formatCurrency(item.inflow)}
                  </span>
                </div>

                {/* Outflow Bar */}
                <div className="flex items-center gap-3">
                  <span className="w-16 text-xs text-gray-500">Outflow</span>

                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{
                        width: `${(item.outflow / cashFlowChartMaximum) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <span className="w-28 text-right text-xs text-gray-600">
                    {formatCurrency(item.outflow)}
                  </span>
                </div>
              </div>
            ))}
          </div>
       </div>
          </div>
                ) : activeSection === "Cards" ? (
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Cards
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage your personal and business cards.
            </p>
          </div>
     ) : activeSection === "Reports" ? (
  <div>
    <h1 className="mb-6 text-2xl font-bold text-gray-900">
      Financial Reports
    </h1>

    <p className="mb-6 text-sm text-gray-500">
      Analyse your income, expenses and overall financial performance.
    </p>

    <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">
      {reportPeriod === "monthly"
        ? "Monthly Financial Report"
        : reportPeriod === "quarterly"
          ? "Quarterly Financial Report"
          : "Annual Financial Report"}
    </h2>

    <p className="mt-1 text-sm text-gray-500">
      Review your income, expenses and net balance.
    </p>

    <div className="mt-4 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setReportPeriod("monthly")}
        className={`rounded-lg px-4 py-2 text-sm font-semibold ${
          reportPeriod === "monthly"
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Monthly
      </button>

      <button
        type="button"
        onClick={() => setReportPeriod("quarterly")}
        className={`rounded-lg px-4 py-2 text-sm font-semibold ${
          reportPeriod === "quarterly"
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Quarterly
      </button>

      <button
        type="button"
        onClick={() => setReportPeriod("annual")}
        className={`rounded-lg px-4 py-2 text-sm font-semibold ${
          reportPeriod === "annual"
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Annual
      </button>
    </div>
  </div>

  <div className="flex flex-wrap items-center gap-3">
    <input
      type="month"
      value={reportMonth}
      onChange={(event) => setReportMonth(event.target.value)}
      className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 outline-none focus:border-blue-500"
    />

    <button
      type="button"
      onClick={exportMonthlyReportToCSV}
      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
    >
      Download Report
    </button>
  </div>
</div>

<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
  <div className="rounded-xl bg-emerald-50 p-5">
    <p className="text-sm font-medium text-emerald-700">
      {reportPeriod === "monthly"
        ? "Monthly Income"
        : reportPeriod === "quarterly"
          ? "Quarterly Income"
          : "Annual Income"}
    </p>
    <p className="mt-2 text-2xl font-bold text-emerald-800">
      {formatCurrency(displayedIncome)}
    </p>
  </div>

  <div className="rounded-xl bg-rose-50 p-5">
    <p className="text-sm font-medium text-rose-700">
      {reportPeriod === "monthly"
        ? "Monthly Expenses"
        : reportPeriod === "quarterly"
          ? "Quarterly Expenses"
          : "Annual Expenses"}
    </p>
    <p className="mt-2 text-2xl font-bold text-rose-800">
      {formatCurrency(displayedExpenses)}
    </p>
  </div>

  <div className="rounded-xl bg-blue-50 p-5">
    <p className="text-sm font-medium text-blue-700">
      Net Balance
    </p>
    <p className="mt-2 text-2xl font-bold text-blue-800">
      {formatCurrency(displayedNet)}
    </p>
  </div>
</div>

<div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">
      Expense Breakdown
    </h2>
    <p className="mt-1 text-sm text-gray-500">
      See how your expenses are distributed across categories.
    </p>
  </div>

  {sortedExpenseCategories.length === 0 ? (
    <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
      No expenses recorded for this reporting period.
    </p>
  ) : (
    <div className="space-y-5">
      {sortedExpenseCategories.map(([category, amount]) => {
        const percentage =
          displayedExpenses > 0
            ? (amount / displayedExpenses) * 100
            : 0;

        return (
          <div key={category}>
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-gray-700">
                {category}
              </span>

              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(amount)}
                </span>
                <span className="ml-2 text-xs text-gray-500">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  )}
</div>

<div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">
      Income Breakdown
    </h2>
    <p className="mt-1 text-sm text-gray-500">
      See where your income comes from.
    </p>
  </div>

  {sortedIncomeCategories.length === 0 ? (
    <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
      No income recorded for this reporting period.
    </p>
  ) : (
    <div className="space-y-5">
      {sortedIncomeCategories.map(([category, amount]) => {
        const percentage =
          displayedIncome > 0
            ? (amount / displayedIncome) * 100
            : 0;

        return (
          <div key={category}>
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-gray-700">
                {category}
              </span>

              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(amount)}
                </span>
                <span className="ml-2 text-xs text-gray-500">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  )}
</div>

<div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">
      Income vs Expenses
    </h2>
    <p className="mt-1 text-sm text-gray-500">
      Compare your money received and money spent.
    </p>
  </div>

  <div className="space-y-6">
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">
          Income
        </span>
        <span className="text-sm font-bold text-emerald-700">
          {formatCurrency(displayedIncome)}
        </span>
      </div>

      <div className="h-5 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
          style={{ width: `${incomeBarWidth}%` }}
        />
      </div>
    </div>

    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">
          Expenses
        </span>
        <span className="text-sm font-bold text-rose-700">
          {formatCurrency(displayedExpenses)}
        </span>
      </div>

      <div className="h-5 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-rose-500 transition-all duration-500"
          style={{ width: `${expensesBarWidth}%` }}
        />
      </div>
    </div>
  </div>

  <div className="mt-6 border-t border-gray-100 pt-5">
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-600">
        Net Balance
      </span>

      <span
        className={`text-lg font-bold ${
          displayedNet >= 0
            ? "text-emerald-700"
            : "text-rose-700"
        }`}
      >
        {formatCurrency(displayedNet)}
      </span>
    </div>
  </div>
</div>

<div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">
      Six-Month Financial Trends
    </h2>
    <p className="mt-1 text-sm text-gray-500">
      Track your income and expenses over the last six months.
    </p>
  </div>

  <div className="mb-6 flex flex-wrap gap-4 text-sm">
    <div className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-full bg-emerald-500"></span>
      <span className="text-gray-600">Income</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-full bg-rose-500"></span>
      <span className="text-gray-600">Expenses</span>
    </div>
  </div>

  <div className="grid grid-cols-6 gap-3">
    {sixMonthReports.map((report) => (
      <div
        key={report.month}
        className="flex min-w-0 flex-col items-center"
      >
        <div className="flex h-48 w-full items-end justify-center gap-1 rounded-lg bg-gray-50 px-1 pt-2">
          <div
            title={`Income: ${formatCurrency(report.income)}`}
            className="w-1/2 rounded-t-md bg-emerald-500 transition-all duration-300"
            style={{
              height: `${Math.max(
                (report.income / sixMonthMaximum) * 100,
                report.income > 0 ? 2 : 0
              )}%`,
            }}
          />

          <div
            title={`Expenses: ${formatCurrency(report.expenses)}`}
            className="w-1/2 rounded-t-md bg-rose-500 transition-all duration-300"
            style={{
              height: `${Math.max(
                (report.expenses / sixMonthMaximum) * 100,
                report.expenses > 0 ? 2 : 0
              )}%`,
            }}
          />
        </div>

        <p className="mt-3 text-center text-xs font-medium text-gray-600">
          {report.month}
        </p>

        <p className="mt-1 text-center text-xs text-gray-500">
          Net: {formatCurrency(report.net)}
        </p>
      </div>
    ))}
  </div>
</div>

  </div>
) : activeSection === "Payments" ? (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Payments
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Track money received and payments made across your personal and business accounts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                  Payments Received
                </p>
                <h2 className="mt-3 text-2xl font-bold text-emerald-700">
                  ₦0.00
                </h2>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                  Payments Made
                </p>
                <h2 className="mt-3 text-2xl font-bold text-rose-700">
                  ₦0.00
                </h2>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                  Pending Payments
                </p>
                <h2 className="mt-3 text-2xl font-bold text-amber-600">
                  ₦0.00
                </h2>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                  Net Payments
                </p>
                <h2 className="mt-3 text-2xl font-bold text-blue-700">
                  ₦0.00
                </h2>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Payment History
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    View and manage your incoming and outgoing payments.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddPayment(true)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  + Add Payment
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-4 py-4 font-semibold">Payment</th>
                    <th className="px-4 py-4 font-semibold">Date</th>
                    <th className="px-4 py-4 font-semibold">Method</th>
                    <th className="px-4 py-4 font-semibold">Type</th>
                    <th className="px-4 py-4 font-semibold">Amount</th>
                    <th className="px-4 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-sm text-gray-500"
                    >
                      No payment records yet.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

                     {showAddPayment && (
            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Add New Payment
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter the details of the payment.
                </p>
              </div>

              <form
                onSubmit={handleAddPayment}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {<div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newPayment.name}
                    onChange={(e) =>
                      setNewPayment({ ...newPayment, name: e.target.value })
                    }
                    placeholder="e.g. Client Payment"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Amount (₦)
                  </label>
                  <input
                    type="number"
                    required
                    min="0.01"
                    step="0.01"
                    value={newPayment.amount}
                    onChange={(e) =>
                      setNewPayment({ ...newPayment, amount: e.target.value })
                    }
                    placeholder="e.g. 25000"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newPayment.date}
                    onChange={(e) =>
                      setNewPayment({ ...newPayment, date: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Method
                  </label>
                  <select
                    value={newPayment.method}
                    onChange={(e) =>
                      setNewPayment({ ...newPayment, method: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="USSD">USSD</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Type
                  </label>
                  <select
                    value={newPayment.type}
                    onChange={(e) =>
                      setNewPayment({
                        ...newPayment,
                        type: e.target.value as "income" | "expense",
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="income">Money Received (Income)</option>
                    <option value="expense">Money Paid (Expense)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Status
                  </label>
                  <select
                    value={newPayment.status}
                    onChange={(e) =>
                      setNewPayment({
                        ...newPayment,
                        status: e.target.value as "completed" | "pending" | "failed",
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Account Type
                  </label>
                  <select
                    value={newPayment.accountType}
                    onChange={(e) =>
                      setNewPayment({
                        ...newPayment,
                        accountType: e.target.value as "personal" | "business",
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="personal">Personal</option>
                    <option value="business">Business</option>
                  </select>
                </div>

                <div className="flex flex-wrap gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Save Payment
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAddPayment(false)}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}


          </div>

 

          ) : (
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeSection}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              This section is coming soon.
            </p>
          </div>
        )}
        
        {showAddTransaction && (
          <div className="border-t border-slate-200 bg-slate-50 p-6">
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Add New Transaction
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Enter the details of your financial transaction.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddTransaction(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
                >
                  Close
                </button>
              </div>

              <form
                onSubmit={handleAddTransaction}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Transaction Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newTransaction.name}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g. Salary Payment"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={newTransaction.category}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        category: e.target.value,
                      })
                    }
                    placeholder="e.g. Income, Utilities"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Transaction Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newTransaction.date}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        date: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Amount (₦)
                  </label>
                  <input
                    type="number"
                    required
                    min="0.01"
                    step="0.01"
                    value={newTransaction.amount}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        amount: e.target.value,
                      })
                    }
                    placeholder="e.g. 50000"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Transaction Type
                  </label>
                  <select
                    value={newTransaction.type}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        type: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Account Type
                  </label>
                  <select
                    value={newTransaction.accountType}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        accountType: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="personal">Personal</option>
                    <option value="business">Business</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={newTransaction.status}
                    onChange={(e) =>
                      setNewTransaction({
                        ...newTransaction,
                        status: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>

                <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowAddTransaction(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Save Transaction
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}


    


      </main>
    </div>
  );
}
