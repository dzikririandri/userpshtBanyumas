const InputText = ({ label, placeholder, onChange, name }) => {
    return (
        <div className="mb-4">
            {label && <label className="text-gray-700   text-sm font-bold mb-2">{label}</label>}
            
            <br /><input    
            name={name}
                type="text"
                placeholder={placeholder}
                onChange={onChange}
                className="px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-full"
            />
        </div>
    );
};

export {InputText };