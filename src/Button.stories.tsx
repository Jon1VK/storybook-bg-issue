import preview from '../shared/preview';

function Button({ children }: { children: React.ReactNode }) {
  return (
    <button
      style={{
        border: '1px solid #999',
        borderRadius: 4,
        padding: '8px 16px',
      }}
    >
      {children}
    </button>
  );
}

const meta = preview.meta({
  title: 'Button',
  component: Button,
});

export const Default = meta.story({
  args: { children: 'Button' },
});
