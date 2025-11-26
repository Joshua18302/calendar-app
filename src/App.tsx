import Calendar from "./Components/Calendar";
import "./App.css";

function App() {
  return (
    <>
      <div className="calendar-container">
        <Calendar date={new Date()}></Calendar>
      </div>
    </>
  );
}

export default App;
