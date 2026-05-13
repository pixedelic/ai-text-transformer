type TextInputProps = {
    value: string
    onChange: (value: string) => void
}

function TextInput( {
    value,
    onChange
} : TextInputProps) {
    return(
        <textarea
          className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none h-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your text here..."
        />
    )
}

export default TextInput