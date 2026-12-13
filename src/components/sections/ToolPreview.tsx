import { useState } from 'react';

const EXAMPLES = [
  { name: 'JSON', input: '{"tools":100,"signup":false}' },
  { name: 'Color', input: '#ff652a' },
  { name: 'Meta', input: '100ToolCrate | Free browser tools' },
];

function convert(name: string, value: string) {
  if (name === 'JSON') {
    try {
      return JSON.stringify(JSON.parse(value), null, 2);
    } catch {
      return 'Enter valid JSON to format it.';
    }
  }
  if (name === 'Color') {
    if (!/^#[a-f0-9]{6}$/i.test(value)) return 'Enter a six-digit hex color, e.g. #ff652a.';
    const rgb = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
    return `rgb(${rgb.join(', ')})`;
  }
  const escaped = value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<title>${escaped}</title>\n${value.length} characters`;
}

export default function ToolPreview() {
  const [tool, setTool] = useState(EXAMPLES[0]);
  const [value, setValue] = useState(tool.input);
  return (
    <section className="tool-preview" aria-labelledby="preview-title">
      <h2 id="preview-title">Try a browser tool</h2>
      <div className="tabs" role="group" aria-label="Example tools">
        {EXAMPLES.map((item) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={tool === item}
            onClick={() => {
              setTool(item);
              setValue(item.input);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <label>
        <span className="mono">Input</span>
        <textarea
          rows={2}
          value={value}
          spellCheck={false}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <span className="mono">Output</span>
      <output>{convert(tool.name, value)}</output>
    </section>
  );
}
