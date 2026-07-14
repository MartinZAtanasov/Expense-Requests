import { BrowserRouter, Routes, Route } from "react-router";
import { BaseLayout } from "./layout/BaseLayout";
import { CssBaseline } from "@mui/material";
import { UsersPage } from "./users/pages/UsersPage";
import { ExpensesPage } from "./expenses/pages/ExpensesPage";
import { UsersContextProvider } from "./users/context/UsersContext";

function App() {
  return (
    <>
      <CssBaseline />

      <UsersContextProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<BaseLayout />}>
              <Route path="/users" element={<UsersPage />} />
              <Route path="/expenses" element={<ExpensesPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UsersContextProvider>
    </>
  );
}

export default App;
