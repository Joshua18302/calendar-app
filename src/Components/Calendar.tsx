import { useState, useEffect } from "react";
import "./Calendar.css";

type CalendarProps = {
  date: Date;
};

const Calendar = ({ date }: CalendarProps) => {
  const today = new Date(date);
  const [currentDate, setcurrentDate] = useState(date);
  const [selectedDate, setselectedDate] = useState<Date | null>(null);
  const [firstDay, setfirstDay] = useState(0);
  const [daysInMonth, setdaysInMonth] = useState(0);

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    setfirstDay(new Date(year, month, 1).getDay());
    setdaysInMonth(new Date(year, month + 1, 0).getDate());
  }, [currentDate]);

  const prevMonth = () => {
    setcurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setcurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleDateSelect = (date: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    if (
      year == selectedDate?.getFullYear() &&
      month == selectedDate.getMonth() &&
      date == selectedDate.getDate()
    )
      setselectedDate(null);
    else setselectedDate(new Date(year, month, date));
  };

  const highlightSelectedDate = (date: number) => {
    if (
      currentDate.getFullYear() == today.getFullYear() &&
      currentDate.getMonth() == today.getMonth() &&
      date == today.getDate()
    )
      return true;

    if (!selectedDate) return false;
    if (
      currentDate.getFullYear() == selectedDate.getFullYear() &&
      currentDate.getMonth() == selectedDate.getMonth() &&
      date == selectedDate.getDate()
    )
      return true;

    return false;
  };

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return (
    <>
      <div className="calendar w-full h-full flex flex-col  shadow-lg rounded-lg">
        <div className="cal-header text-xl bg-blue-300 flex justify-around items-center rounded-t-lg h-1/6">
          <button onClick={prevMonth} className="arrow">
            &lt;
          </button>
          <span className="flex items-center justify-center w-3/5">
            {currentDate.toLocaleString("default", { month: "long" })} &nbsp;
            {currentDate.getFullYear()}
          </span>
          <button onClick={nextMonth} className="arrow">
            &gt;
          </button>
        </div>
        <div className={`grid grid-cols-7 grid-rows-1 gap-1`}>
          {dayNames.map((day) => (
            <div
              key={day}
              className="cal-box py-2 flex items-center justify-center font-bold"
            >
              {day}
            </div>
          ))}
        </div>
        <div className={`flex-1 grid grid-cols-7 gap-1 mb-2`}>
          {Array.from({ length: firstDay }).map((_, index) => (
            <div key={index} className="cal-box" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, index) => (
            <div
              key={`${currentDate.getFullYear()}-${currentDate.getMonth()}-${index + 1}`}
              className={`cal-box hover:bg-gray-200 cursor-pointer flex items-center justify-center box-border
                ${highlightSelectedDate(index + 1) ? "selected" : ""} `}
              onClick={() => handleDateSelect(index + 1)}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Calendar;
