import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from './TaskCard';

// Mock @hello-pangea/dnd to avoid complex setup
vi.mock('@hello-pangea/dnd', () => ({
  Draggable: ({ children }) => children({
    draggableProps: {
      style: {},
    },
    dragHandleProps: {},
    innerRef: vi.fn(),
  }, {
    isDragging: false,
  }),
}));

describe('TaskCard Component', () => {
  const mockTask = {
    id: '123',
    title: 'Test Task Card',
    description: 'This is a description',
    priority: 'High',
    dueDate: '2023-12-31T00:00:00.000Z',
    tags: ['tag1', 'tag2'],
    columnId: 'todo',
    createdAt: new Date().toISOString()
  };

  it('renders task details correctly', () => {
    render(
        <TaskCard task={mockTask} index={0} onClick={() => {}} />
    );

    expect(screen.getByText('Test Task Card')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByText('High')).toBeInTheDocument();
    expect(screen.getByText('#tag1')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(
        <TaskCard task={mockTask} index={0} onClick={handleClick} />
    );

    // Click the card (the outer div rendered by our mock)
    // The mock renders children, and the child of Draggable is the div with onClick
    // ensuring we click something that bubbles or is the element
    fireEvent.click(screen.getByText('Test Task Card')); 
    expect(handleClick).toHaveBeenCalledWith(mockTask);
  });
});
