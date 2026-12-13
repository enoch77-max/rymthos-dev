import { STACK_GROUPS } from '../../data/stack';

export default function Stack() {
  return (
    <dl className="stack-list">
      {STACK_GROUPS.map((group) => (
        <div key={group.id}>
          <dt>{group.label}</dt>
          <dd>{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
