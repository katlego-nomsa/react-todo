import './search.css'
import { MoonSleep } from "reicon-react";

type SearchiconProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

function Searchicon({ searchTerm, onSearchChange }: SearchiconProps) {
  return (
    
    <header className="container">
      <h1>To Do List</h1>
      <main>
        <div className='Search'> 
          <input
            type="search"
            placeholder="Search notes..."
            aria-label="Search notes"
            className="search-input"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <div className="container-2">
          <select className="option">
            <option>All</option>
            <option>Complete</option>
            <option>Incomplete</option>
          </select>
          <MoonSleep className='btn'/>
        </div>
      </main>
    </header>
  );
}
export default Searchicon;
