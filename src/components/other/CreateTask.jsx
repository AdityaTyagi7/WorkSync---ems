import React, {useContext, useState} from 'react';
import { AuthContext } from '../../context/AuthProvider';


const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskDate, setTaskDate] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [category, setCategory] = useState('');

    const [newTask, setNewTask] = useState({});

    const submitHandler = (e) => {
        e.preventDefault()

        // 1. Create the new task object
        const ATask = {
            date: taskDate,          // 👈 Here
            description: taskDescription, // 👈 Here
            title: taskTitle,        // 👈 And here (just to be safe)
            category: category,
            active: false,
            newTask: true,
            completed: false,
            failed: false
        };

        // 2. Update the userData state immutably
        // We use .map() to create a NEW array
        const updatedUserData = userData.map(user => {
            // Return a new user object
            return {
                ...user, // Copy all old user properties
                tasks: [
                    ...user.tasks, // Copy all old tasks
                    ATask          // Add the new task
                ],
                taskNumbers: {
                    ...user.taskNumbers, // Copy old taskNumbers properties
                    newTask: user.taskNumbers.newTask + 1 // Overwrite and increment newTask count
                }
            };
        });

        // 3. Set the new array as the state
        setUserData(updatedUserData);
        console.log(updatedUserData); // This will now show the correct data

        // 4. Reset the form fields
        setTaskDate('')
        setAssignTo('')
        setCategory('')
        setTaskDescription('')
        setTaskTitle('')
    }

    return ( 
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={(e) =>{
                submitHandler(e)
            }} className='flex flex-wrap w-full items-start justify-between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input value={taskTitle} onChange={(e) => {
                            setTaskTitle(e.target.value)
                        }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder=''/>
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input value={taskDate} onChange={(e) => {
                            setTaskDate(e.target.value)
                        }}  className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                        <input value={assignTo} onChange={(e) => {
                            setAssignTo(e.target.value)
                        }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input value={category} onChange={(e) => {
                            setCategory(e.target.value)
                        }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='design, dev etc'/>
                    </div>
                </div>
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea value={taskDescription} onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }} className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id=""></textarea>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>
            </form>
        </div>
    );
}
 
export default CreateTask;