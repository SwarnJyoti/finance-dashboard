import { createContext, useState } from "react";
import initialData from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("");

  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  const updateTransaction = (updatedTx) => {
    setTransactions(
      transactions.map((t) =>
        t.id === updatedTx.id ? updatedTx : t
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,
        setRole,
        filter,
        setFilter,
        addTransaction,
        updateTransaction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};