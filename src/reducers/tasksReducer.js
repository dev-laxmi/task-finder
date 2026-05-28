import { initialData } from "../fakeData/data";

const tasksReducer = (state, action) => {
	switch (action.type) {
		case "ADD_TASK":
			return [...state, action.payload];

		case "EDIT_TASK":
			return state.map((t) =>
				t.id === action.payload.id ? action.payload : t
			);

		case "DELETE_TASK":
			return state.filter((t) => t.id !== action.payload);

		case "DELETE_ALL_TASK":
			return [];

		case "FAVOURITE_TASK":
			return state.map((t) =>
				t.id === action.payload
					? { ...t, isFavourite: !t.isFavourite }
					: t
			);

		case "SEARCH_TASK":
			return initialData.filter((t) =>
				t.title.toLowerCase().includes(action.payload.toLowerCase())
			);

		default:
			return state;
	}
};

export default tasksReducer;
