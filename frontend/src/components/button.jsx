export default function FormInput({
  id ,
  name ,
  type ,
  placeholder ,
  className ,
  labelName,
}) {
  return (
    <>
      <form className="login-form">
        <div className="form-group">
          <label htmlFor={id}>{labelName}</label>
          <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            className={className}
          />
        </div>
      </form>
    </>
  );
}
