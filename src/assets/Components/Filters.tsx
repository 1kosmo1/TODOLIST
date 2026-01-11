import { type Dispatch, type FC } from "react";

interface IFiltersProps{
    setSearch:Dispatch<React.SetStateAction<string>>;
}
const Filters:FC<IFiltersProps> = ({setSearch}) => {
    

    return (
        <div className="filters">
            <input 
                className="search__input" 
                type="text" 
                placeholder="Search note..."
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    )
}

export default Filters;