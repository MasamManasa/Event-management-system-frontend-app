import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import UpcomingEvents from "./pages/UpcomingEvents";
import AddEvent from "./pages/AddEvent";   // ✅ added
import EditEvent from "./pages/EditEvent";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<UpcomingEvents />} />
          <Route path="/add-event" element={<AddEvent />} /> {/* ✅ added */}
          <Route path="/edit/:id" element={<EditEvent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;