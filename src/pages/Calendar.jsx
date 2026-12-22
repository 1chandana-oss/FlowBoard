import { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
  isSameDay,
  parseISO,
} from "date-fns";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("flowboard-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    const loadTasks = () => {
      const savedTasks = localStorage.getItem("flowboard-tasks");
      setTasks(savedTasks ? JSON.parse(savedTasks) : []);
    };

    window.addEventListener("storage", loadTasks);

    return () => {
      window.removeEventListener("storage", loadTasks);
    };
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getTasksForDay = (day) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false;
      return isSameDay(parseISO(task.dueDate), day);
    });
  };

  return (
    <section className="calendar-page">
      <div className="page-heading">
        <div>
          <h1>Calendar</h1>
          <p>View and manage your tasks by date.</p>
        </div>
      </div>

      <div className="calendar-container">
        <div className="calendar-header">
          <h2>{format(currentMonth, "MMMM yyyy")}</h2>

          <div className="calendar-navigation">
            <button
              onClick={() =>
                setCurrentMonth(subMonths(currentMonth, 1))
              }
              aria-label="Previous month"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => setCurrentMonth(new Date())}
            >
              Today
            </button>

            <button
              onClick={() =>
                setCurrentMonth(addMonths(currentMonth, 1))
              }
              aria-label="Next month"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="calendar-grid">
          {weekDays.map((day) => (
            <div className="calendar-weekday" key={day}>
              {day}
              <div className="selected-date-tasks">
  <h3>
    Tasks for {format(selectedDate, "dd MMMM yyyy")}
  </h3>

  {getTasksForDay(selectedDate).length > 0 ? (
    getTasksForDay(selectedDate).map((task) => (
      <div className="selected-task-card" key={task.id}>
        <div>
          <h4>{task.name}</h4>
          <p>{task.project}</p>
        </div>

        <span className={`task-priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>
    ))
  ) : (
    <p className="empty-tasks">No tasks scheduled for this date.</p>
  )}
</div>
            </div>
          ))}

          {calendarDays.map((day) => {
            const dayTasks = getTasksForDay(day);

            return (
              <div
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`calendar-day ${!isSameMonth(day, currentMonth) ? "other-month" : ""
                  } ${isToday(day) ? "today" : ""}
  ${isSameDay(day, selectedDate) ? "selected" : ""}`}
              >
                <span className="calendar-date">
                  {format(day, "d")}
                </span>

                <div className="calendar-day-tasks">
                  {dayTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`calendar-task ${task.status === "Completed"
                          ? "completed"
                          : ""
                        }`}
                      title={`${task.name} - ${task.status}`}
                    >
                      {task.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Calendar;