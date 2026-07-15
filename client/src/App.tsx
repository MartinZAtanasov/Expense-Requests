import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { BaseLayout } from "./layout/BaseLayout";
import { CssBaseline } from "@mui/material";
import { UsersPage } from "./users/pages/UsersPage";
import { ExpensesPage } from "./expenses/pages/ExpensesPage";
import { UsersContextProvider } from "./users/context/UsersContext";
import { ExpensePage } from "./expenses/pages/ExpensePage";
import { CreateExpensePage } from "./expenses/pages/CreateExpensePage";

function App() {
  return (
    <>
      <CssBaseline />

      <UsersContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />

            <Route element={<BaseLayout />}>
              <Route path="/users" element={<UsersPage />} />
              <Route path="/expenses" element={<ExpensesPage />} />
              <Route path="/expenses/new" element={<CreateExpensePage />} />
              <Route path="/expenses/:id" element={<ExpensePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UsersContextProvider>
    </>
  );
}

export default App;
