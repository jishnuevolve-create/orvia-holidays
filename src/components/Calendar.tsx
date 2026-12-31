import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';

export default function Calendar({ selected, onSelect }: { selected?: Date; onSelect: (date?: Date) => void }) {
  const today = new Date();
  return (
    <DayPicker
      autoFocus
      mode="single"
      className="calendar"
      selected={selected}
      defaultMonth={selected ?? today}
      startMonth={today}
      endMonth={new Date(today.getFullYear() + 2, 11)}
      disabled={{ before: today }}
      onSelect={onSelect}
    />
  );
}
