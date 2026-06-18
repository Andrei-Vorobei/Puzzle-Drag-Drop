function DraggableItem({ puzzleElement, handleDragStart }) {
  return (
    <>
      {puzzleElement.elementSrc && (
        <img
          draggable
          onDragStart={(event) => handleDragStart?.(event, puzzleElement)}
          src={`./${puzzleElement.elementSrc}`}
          alt="Кусочек пазла"
        />
      )}
    </>
  );
}

export default DraggableItem;