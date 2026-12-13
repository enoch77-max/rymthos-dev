const STEPS = [
  ['Scope', 'We agree on the deliverables, timeline, and fixed price in writing.'],
  ['Build', 'A 50% deposit reserves your slot and starts development.'],
  ['Preview', 'Test the working build on a private link before paying the balance.'],
  ['Handover', 'We transfer the code and accounts with a guide and 30 days of free fixes.'],
];

export default function Approach() {
  return (
    <ol className="process-list">
      {STEPS.map(([label, detail], index) => (
        <li key={label}>
          <span className="pixel">0{index + 1}</span>
          <div>
            <strong>{label}</strong>
            <p>{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
