import "../scss/Search.scss";
import { useForm } from "react-hook-form";

const Search = ({ submitHandler, isDark }) => {
  const { handleSubmit, register } = useForm();

  return (
    <div className="search-component">
      <form
        className={`form ${isDark ? "dark-mode" : ""}`}
        onSubmit={handleSubmit(submitHandler)}
      >
        <input
          {...register("username")}
          className={`username-input ${isDark ? "dark-mode" : ""}`}
          type="text"
          placeholder={`Enter a Github Username...`}
        />
        <button className="submit-btn">Search</button>
      </form>
    </div>
  );
};

export default Search;
