/* eslint-disable react/prop-types */
import { useState } from "react";
import SeachIcon from "../../assets/icon/SeachIcon";
import { useTasksDispatch } from "../../context/Context";

const SearchTask = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const dispatch = useTasksDispatch();

	const handleSearch = (searchValue) => {
		setSearchTerm(searchValue);

		dispatch({
			type: "SEARCH_TASK",
			payload: searchValue,
		});
	};

	return (
		<form>
			<div className="flex">
				<div className="relative overflow-hidden rounded-lg text-gray-50 md:min-w-[380px] lg:min-w-[440px]">
					<input
						type="search"
						id="search-dropdown"
						className="z-20 block w-full bg-gray-800 px-4 py-2 pr-10 focus:outline-none"
						placeholder="Search Task"
						value={searchTerm}
						onChange={(e) => handleSearch(e.target.value)}
						required
					/>

					<button
						type="submit"
						className="absolute right-2 top-0 h-full rounded-e-lg text-white md:right-4"
					>
						<SeachIcon />

						<span className="sr-only">Search</span>
					</button>
				</div>
			</div>
		</form>
	);
};

export default SearchTask;
