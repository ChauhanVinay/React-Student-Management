import { useState, useContext } from 'react';
import { StudentContext } from './context/StudentContext';
import StudentList from './components/StudentList';
import Modal from './components/Modal';
import StudentForm from './components/StudentForm';
import './App.css';

function App() {
  const { addStudent, updateStudent } = useContext(StudentContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);

  return (
    <div className="container">
      <h1>Student Manager</h1>
      <button onClick={() => { setCurrentStudent(null); setIsModalOpen(true); }}>
        Add Student
      </button>
      
      <StudentList onEdit={(s) => { setCurrentStudent(s); setIsModalOpen(true); }} />

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <StudentForm 
            existingData={currentStudent} 
            onSave={(data) => { 
              currentStudent ? updateStudent(data) : addStudent(data);
              setIsModalOpen(false); 
            }} 
          />
        </Modal>
      )}
    </div>
  );
}
export default App;