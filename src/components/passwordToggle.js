import EyeClose from "./icons/EyeClose";
import EyeOpen from "./icons/EyeOpen";

const PasswordToggle = ({
  passwordVisible,
  setPasswordVisible,
  text,
  setPassword,
}) => {
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };
  
  return (
    <div className="relative w-full mb-5">
      <input
        type={passwordVisible ? "text" : "password"}
        id="password"
        className="block p-3 px-4 text-lg w-full text-gray-900 bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        type="button"
        onClick={togglePasswordVisibility}
        className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
      >
        {passwordVisible ? <EyeOpen /> : <EyeClose /> }
      </button>
      <label
        htmlFor="password"
        className="px-3 absolute text-lg text-gray-500 duration-300 transform -translate-y-6 scale-75 top-2 bg-white left-4 z-10 origin-[0] peer-focus:left-4 peer-focus:text-green-900 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
      >
        {text}
      </label>
    </div>
  );
};

export default PasswordToggle;
