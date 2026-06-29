import { useState } from "react"

const StudentForm = ({ existingData, onSave }) => {
    const [name, setName] = useState(existingData ? existingData.name : '');
    const [grade, setGrade] = useState(existingData ? existingData.grade : '');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...existingData, name, grade });
    };

    return (
        <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="Grade" required />
      <button type="submit">{existingData ? 'Update' : 'Add'}</button>
    </form>
    );
};

export default StudentForm;