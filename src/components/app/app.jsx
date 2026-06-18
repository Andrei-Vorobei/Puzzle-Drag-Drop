/**
 * App — главный компонент пазла.
 *
 * Описание:
 * - Загружает набор фрагментов (sourceElements) и пустую сетку (draggedElements).
 * - Обеспечивает логику начала перетаскивания (`handleDragStart`) и сброса в ячейку (`handleDrop`).
 * - Использует компоненты `DraggableItem` и `DropTarget` для отображения и управления drag&drop.
 *
 * Поведение:
 * - Источник фрагментов хранится в `sourceElements`.
 * - Состояние `draggedElements` представляет текущую сетку пазла (может содержать пустые объекты).
 * - Текущий перетаскиваемый элемент хранится в `draggableElement`.
 *
 * Файлы связанные с компонентом:
 * - src/components/draggable-item/draggable-item.jsx
 * - src/components/drop-target/drop-target.jsx
 */
import { useEffect, useState } from 'react';

import puzzleImage from '../../images/puzzle.png';
import DraggableItem from '../draggable-item/draggable-item.jsx';
import DropTarget from '../drop-target/drop-target.jsx';

function App() {
  const [sourceElements, setSourceElements] = useState([]);
  const [draggedElements, setDraggedElements] = useState([]);
  const [draggableElement, setDraggableElement] = useState({});

  function handleDragStart(event, currentElement) {
    event.stopPropagation();
    setDraggableElement(currentElement);
  }

  function handleDrop(event, index) {
    event.preventDefault();
    setSourceElements([
      ...sourceElements.filter((element) => element.id !== draggableElement.id),
    ]);

    setDraggedElements(
      draggedElements.map((element, elementIndex) => {
        if (elementIndex === index) return draggableElement;
        if (element.id === draggableElement.id) return {};
        return element;
      })
    );

    setDraggableElement({});
  }

  useEffect(() => {
    const parts = [...Array(25)]
      .map((_, index) => ({
        elementSrc: `puzzle-piece-${index}.png`,
        id: index,
      }))
      .sort(() => Math.random() - 0.5);
    const emptyPuzzleData = [...Array(25)].map(() => ({}));

    setSourceElements([...parts]);
    setDraggedElements([...emptyPuzzleData]);
  }, []);

  return (
    <section className="container">
      <ul className="list">
        {sourceElements.map((item) => (
          <li key={item.id}>
            <DraggableItem puzzleElement={item} handleDragStart={handleDragStart} />
          </li>
        ))}
      </ul>

      <ul className="list" style={{ backgroundImage: `url(${puzzleImage})` }}>
        {draggedElements.map((item, index) => (
          <DropTarget
            key={index}
            dropTargetIndex={index}
            handleDrop={handleDrop}
            item={item}
          >
            <DraggableItem puzzleElement={item} handleDragStart={handleDragStart} />
          </DropTarget>
        ))}
      </ul>
    </section>
  );
}

export default App;
