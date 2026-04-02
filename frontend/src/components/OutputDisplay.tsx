interface OutputDisplayProps {
  text: string;
}

export default function OutputDisplay({ text }: OutputDisplayProps) {
  return (
    <div className="w-full mt-6">
      <h2 className="text-lg font-semibold mb-2">Result</h2>
      <textarea
        readOnly
        value={text}
        className="w-full min-h-[200px] border border-gray-300 rounded-lg p-4 bg-gray-50 resize-y"
        aria-label="Output text"
      />
    </div>
  );
}
