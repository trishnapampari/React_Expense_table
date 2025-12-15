
export default function ContextMenu({ menuPosition, setMenuPosition, setExpenses, rowID }) {
  if (!menuPosition.left) return null;
  return (
    <div className='context-menu1' style={menuPosition}>
      <div onClick={() => setMenuPosition({})}>Edit</div>
      <div onClick={() => {
        setExpenses(prev => prev.filter(expense => expense.id !== rowID));
        setMenuPosition({});
      }}>Delete</div>
    </div>
  );
}
