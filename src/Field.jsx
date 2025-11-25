import "./App.css";
export default function Field({labelName,placeholder,id,type , required}){
    return(<div className="input-field">
        <label htmlFor={id}>{labelName} </label>
        <input required={required} type={type} placeholder={placeholder} id={id} />
    </div>
    );
}