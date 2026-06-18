function DropTarget({ children, dropTargetIndex, handleDrop, item }) {
  return (
    <li
      draggable
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        if (!item.id) {
          handleDrop(event, dropTargetIndex)
        }
        return;
      }}
    >
      {children}
    </li>
  );
}

export default DropTarget;