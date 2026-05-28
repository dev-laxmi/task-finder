/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import { createContext, useContext, useReducer } from "react";
import tasksReducer from "../reducers/tasksReducer";
import { initialData } from "../fakeData/data";

const TaskContext = createContext();
const TaskDispatchContext = createContext();

const TasksProvider = ({ children }) => {
	const [tasks, dispatch] = useReducer(tasksReducer, initialData);

	return (
		<TaskContext.Provider value={tasks}>
			<TaskDispatchContext.Provider value={dispatch}>
				{children}
			</TaskDispatchContext.Provider>
		</TaskContext.Provider>
	);
};

export default TasksProvider;

export function useTasks() {
	return useContext(TaskContext);
}

export function useTasksDispatch() {
	return useContext(TaskDispatchContext);
}
