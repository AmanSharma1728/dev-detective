import "../scss/Search.scss";
import { useForm } from "react-hook-form";

const Search = ({ submitHandler }) => {
  const { handleSubmit, register } = useForm();

  return (
    <div className="search-component">
      <form className="form" onSubmit={handleSubmit(submitHandler)}>
        <input
          className="username-input"
          {...register("username")}
          type="text"
          placeholder={`Enter a Github Username...`}
        />
        <button className="submit-btn">Search</button>
      </form>
    </div>
  );
};

export default Search;
