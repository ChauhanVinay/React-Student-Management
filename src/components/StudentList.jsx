import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"


const StudentList  = ({ onEdit }) => {
 const { students } = useContext(StudentContext);
 
return (
    <ul>
      {students.map(s => (
        <li key={s.id}>
          {s.name} - Grade: {s.grade}
          {s.grade < 40 && <span style={{color: 'red'}}> (AI Alert: Needs Tutoring)</span>}
          <button onClick={() => onEdit(s)}>Edit</button>
        </li>
      ))}
    </ul>
  );
};
export default StudentList;