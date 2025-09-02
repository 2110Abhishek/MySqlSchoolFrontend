import React, { useState } from 'react';
import AddSchool from './components/AddSchoolForm';
import SchoolList from './components/ShowSchools';
import './App.css';

function App() {
  const [refreshList, setRefreshList] = useState(0);

  const handleSchoolAdded = () => {
    setRefreshList(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>School Management System</h1>
      </header>
      <main>
        <AddSchool onSchoolAdded={handleSchoolAdded} />
        <SchoolList key={refreshList} />
      </main>
    </div>
  );
}

export default App;