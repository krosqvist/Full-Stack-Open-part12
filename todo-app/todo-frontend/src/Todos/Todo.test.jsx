import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'

import Todo from './Todo'

test('renders todo text and allows completing a todo', async () => {
  const todo = {
    _id: '123',
    text: 'Test',
    done: false
  }

  const deleteTodo = vi.fn()
  const completeTodo = vi.fn()

  const user = userEvent.setup()

  render(
    <Todo
      todo={todo}
      deleteTodo={deleteTodo}
      completeTodo={completeTodo}
    />
  )

  expect(screen.getByText('Test')).toBeInTheDocument()
  expect(screen.getByText('This todo is not done')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Set as done' }))

  expect(completeTodo).toHaveBeenCalledWith(todo)
})
