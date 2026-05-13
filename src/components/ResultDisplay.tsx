type ResultDisplayProps = {
    error: string | null
    result: string | null
}

function ResultDisplay({
    error,
    result
} : ResultDisplayProps) {
    return (
        <>
            {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
            {result && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-700">{result}</p>
            </div>
            )}
        </>
    )
}
export default ResultDisplay