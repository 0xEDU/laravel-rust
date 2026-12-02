import { useCallback, useEffect, useState } from 'react';

type Task = { id: number; title: string };
type Props = { laravelVersion: string };

export default function Welcome({ laravelVersion }: Props) {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState('');
    const [editing, setEditing] = useState<number | null>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);

    const loadTasks = useCallback(async () => {
        const response = await fetch('/api/tasks', { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('Could not load tasks.');
        setTasks((await response.json()) as Task[]);
    }, []);

    useEffect(() => {
        loadTasks()
            .catch(() => setError('Could not load tasks. Please refresh the page.'))
            .finally(() => setLoading(false));
    }, [loadTasks]);

    async function save() {
        const value = title.trim();
        if (!value) {
            setError('Enter a task title.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            const response = await fetch(editing === null ? '/api/tasks' : `/api/tasks/${editing}`, {
                method: editing === null ? 'POST' : 'PUT',
                headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: value }),
            });
            if (!response.ok) throw new Error('Could not save the task.');
            setTitle('');
            setEditing(null);
            await loadTasks();
        } catch {
            setError('Could not save the task. Please try again.');
        } finally {
            setBusy(false);
        }
    }

    async function remove(id: number) {
        setBusy(true);
        setError('');
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'DELETE',
                headers: { Accept: 'application/json' },
            });
            if (!response.ok) throw new Error('Could not delete the task.');
            if (editing === id) {
                setEditing(null);
                setTitle('');
            }
            await loadTasks();
        } catch {
            setError('Could not delete the task. Please try again.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="min-h-screen bg-stone-100 px-5 py-16 text-stone-900 sm:py-24">
            <div className="mx-auto max-w-2xl">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
                    Laravel Rust · SQLite
                </p>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">A little task list.</h1>
                <p className="mt-4 text-base leading-7 text-stone-600">
                    A simple way to try the task API. Your tasks are saved in the local database.
                </p>
                <section
                    aria-label="Tasks"
                    className="mt-10 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7"
                >
                    <label htmlFor="task-title" className="text-sm font-medium">
                        {editing === null ? 'New task' : 'Edit task'}
                    </label>
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                        <input
                            id="task-title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') void save();
                            }}
                            maxLength={255}
                            placeholder="What needs to be done?"
                            className="min-w-0 flex-1 rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                        />
                        <button
                            type="button"
                            disabled={busy}
                            onClick={() => void save()}
                            className="rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-700 disabled:opacity-50"
                        >
                            {editing === null ? 'Add task' : 'Save changes'}
                        </button>
                        {editing !== null && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditing(null);
                                    setTitle('');
                                    setError('');
                                }}
                                className="rounded-lg px-4 py-3 text-sm text-stone-600 hover:bg-stone-100"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    {error && (
                        <p role="alert" className="mt-3 text-sm text-red-700">
                            {error}
                        </p>
                    )}
                    <div className="mt-8 flex items-center justify-between border-b border-stone-200 pb-3">
                        <h2 className="font-semibold">Your tasks</h2>
                        <span className="text-sm text-stone-500">{tasks.length} total</span>
                    </div>
                    {loading ? (
                        <p className="py-8 text-sm text-stone-500">Loading tasks…</p>
                    ) : tasks.length === 0 ? (
                        <p className="py-8 text-sm text-stone-500">No tasks yet. Add one above.</p>
                    ) : (
                        <ul className="divide-y divide-stone-100">
                            {tasks.map((task) => (
                                <li key={task.id} className="flex items-center gap-3 py-4">
                                    <span className="min-w-0 flex-1 break-words">{task.title}</span>
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => {
                                            setEditing(task.id);
                                            setTitle(task.title);
                                            setError('');
                                        }}
                                        className="rounded-md px-3 py-2 text-sm text-stone-600 hover:bg-stone-100"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => void remove(task.id)}
                                        aria-label={`Delete ${task.title}`}
                                        className="rounded-md px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
                <p className="mt-6 text-xs text-stone-500">
                    Built with Laravel Rust {laravelVersion} · API: /api/tasks
                </p>
            </div>
        </main>
    );
}
