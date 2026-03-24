import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { addShape } from "../features/board/boardSlice";
import { v4 as uuidv4 } from "uuid";

const Canvas = () => {
  const dispatch = useAppDispatch();
  const shapes = useAppSelector((state) => state.board.shapes);

  const handleClick = (e: React.MouseEvent) => {
    const rect = {
      id: uuidv4(),
      type: "rectangle" as const,
      x: e.clientX,
      y: e.clientY,
      width: 100,
      height: 60,
    };

    dispatch(addShape(rect));
  };

  return (
    <div
      onClick={handleClick}
      className="w-full h-screen bg-gray-100 relative"
    >
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className="absolute bg-blue-500 rounded"
          style={{
            top: shape.y,
            left: shape.x,
            width: shape.width,
            height: shape.height,
          }}
        />
      ))}
    </div>
  );
};

export default Canvas;