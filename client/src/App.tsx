import { BrowserRouter, Routes, Route } from "react-router";
import { BaseLayout } from "./layout/BaseLayout";
import { CssBaseline } from "@mui/material";
import { UsersPage } from "./users/pages/UsersPage";
import { ExpensesPage } from "./expenses/pages/ExpensesPage";

function App() {
  return (
    <>
      <CssBaseline />

      <BrowserRouter>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route path="/users" element={<UsersPage />} />
            <Route path="/expenses" element={<ExpensesPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
