const RadioButton = ({ options, name, onChange, label }) => {
    const handleInputChange = (e, value) => {
        e.target.value = value;
        onChange(e); // Pass the event up to the parent component
    };

    return (
         <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-1">{label}</label>
            {options.map((option, index) => (
                <label key={index} className="block text-gray-700 text-sm font-medium mb-1">
                    <input
                        type="radio"
                        name={name}
                        value={option.value}
                        onChange={(e) => onChange(e)}
                        className="mr-2"
                    />
                    {option.label}
                </label>
            ))}
        </div>
    );
};

export { RadioButton };
