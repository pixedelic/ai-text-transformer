type TransformControlsProps = {
    value: string
    onChange: (value: string) => void
    onClick: () => void
    disabled: boolean
    isLoading: boolean
}

function TransformControls({
    value,
    onChange,
    onClick,
    disabled,
    isLoading
} : TransformControlsProps) {
    return (
        <>
            <select
                className="mt-3 w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="seo">SEO</option>
            </select>
            <button
                className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={onClick}
                disabled={disabled}
            >
            {isLoading ? 'Transforming...' : 'Transform'}
            </button>
        </>
    )
}

export default TransformControls
