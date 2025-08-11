import { useInfiniteQuery } from '@tanstack/react-query'

const PAGE_SIZE = 10

function fetchTodos({ pageParam = 1 }) {
  return fetch(`https://jsonplaceholder.typicode.com/todos?_page=${pageParam}&_limit=${PAGE_SIZE}`)
    .then(res => {
      const total = res.headers.get('x-total-count')
      return res.json().then(data => ({ 
        data, 
        total: Number(total),
        nextPage: pageParam * PAGE_SIZE < Number(total) ? pageParam + 1 : undefined
      }))
    })
}

export default function TodosList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError
  } = useInfiniteQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  })

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error loading todos.</div>

  const allTodos = data?.pages?.flatMap(page => page.data) || []

  return (
    <div className="my-8">
      <h2 className="text-xl font-semibold mb-4">Todos (Infinite Scroll)</h2>
      <ul className="divide-y divide-gray-200">
        {allTodos.map(todo => (
          <li key={todo.id} className="py-2 flex items-center justify-between">
            <span>{todo.title}</span>
            <span className={todo.completed ? 'text-green-600' : 'text-red-600'}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex justify-center mt-4">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading more...' : hasNextPage ? 'Load More' : 'No more todos'}
        </button>
      </div>
    </div>
  )
} 