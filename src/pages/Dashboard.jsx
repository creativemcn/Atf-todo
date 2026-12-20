
import { useCallback, useMemo, useState } from 'react';
import {
  Plus,
  ListTodo,
  Check,
  Circle,
  Pencil,
  Trash2,
  LogOut,
  X,
  ClipboardList,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

import '../styles/dashboard.css';

const initialLists = [
  {
    id: 1,
    name: 'Personal',
    tasks: [
      { id: 1, title: 'Read for 30 minutes', completed: true },
      { id: 2, title: 'Plan the week ahead', completed: false },
      { id: 3, title: 'Review my daily goals', completed: false },
    ],
  },
  {
    id: 2,
    name: 'Work',
    tasks: [
      { id: 4, title: 'Complete project designs', completed: false },
      { id: 5, title: 'Review project requirements', completed: true },
    ],
  },
];

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [lists, setLists] = useState(initialLists);
  const [activeListId, setActiveListId] = useState(1);

  const [newListName, setNewListName] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const [showListForm, setShowListForm] = useState(false);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState('');

  const [dialog, setDialog] = useState(null);
  const [dialogValue, setDialogValue] = useState('');

  const [toast, setToast] = useState(null);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }

  const activeList = lists.find(
    (list) => list.id === activeListId
  );

  const totalOpenTasks = useMemo(
    () =>
      lists.reduce(
        (total, list) =>
          total +
          list.tasks.filter((task) => !task.completed).length,
        0
      ),
    [lists]
  );

  const openCount =
    activeList?.tasks.filter((task) => !task.completed).length ?? 0;

  const completedCount =
    activeList?.tasks.filter((task) => task.completed).length ?? 0;

  // CREATE LIST

  function createList(event) {
    event.preventDefault();

    const name = newListName.trim();

    if (!name) return;

    const newList = {
      id: Date.now(),
      name,
      tasks: [],
    };

    setLists((current) => [...current, newList]);
    setActiveListId(newList.id);

    setNewListName('');
    setShowListForm(false);

    showToast('List created successfully.');
  }

  // OPEN RENAME DIALOG

  function openRenameList(list) {
    setDialog({
      type: 'rename-list',
      id: list.id,
      title: 'Rename list',
      message: 'Enter a new name for this list.',
    });

    setDialogValue(list.name);
  }

  // OPEN DELETE LIST DIALOG

  function openDeleteList(list) {
    setDialog({
      type: 'delete-list',
      id: list.id,
      title: 'Delete list?',
      message: `Are you sure you want to delete "${list.name}" and all its tasks? This action cannot be undone.`,
    });
  }

  // OPEN DELETE TASK DIALOG

  function openDeleteTask(task) {
    setDialog({
      type: 'delete-task',
      id: task.id,
      title: 'Delete task?',
      message: `Are you sure you want to delete "${task.title}"?`,
    });
  }

  // CLOSE DIALOG

  function closeDialog() {
    setDialog(null);
    setDialogValue('');
  }

  // CONFIRM DIALOG ACTION

  function confirmDialog() {
    if (!dialog) return;

    if (dialog.type === 'rename-list') {
      const name = dialogValue.trim();

      if (!name) {
        showToast('Please enter a list name.', 'error');
        return;
      }

      setLists((current) =>
        current.map((list) =>
          list.id === dialog.id
            ? { ...list, name }
            : list
        )
      );

      showToast('List renamed successfully.');
    }

    if (dialog.type === 'delete-list') {
      const remaining = lists.filter(
        (list) => list.id !== dialog.id
      );

      setLists(remaining);

      if (activeListId === dialog.id) {
        setActiveListId(remaining[0]?.id ?? null);
      }

      showToast('List deleted successfully.');
    }

    if (dialog.type === 'delete-task') {
      setLists((current) =>
        current.map((list) =>
          list.id === activeListId
            ? {
                ...list,
                tasks: list.tasks.filter(
                  (task) => task.id !== dialog.id
                ),
              }
            : list
        )
      );

      showToast('Task deleted successfully.');
    }

    closeDialog();
  }

  // ADD TASK

  function addTask(event) {
    event.preventDefault();

    const title = newTaskTitle.trim();

    if (!title || !activeListId) return;

    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };

    setLists((current) =>
      current.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: [...list.tasks, newTask],
            }
          : list
      )
    );

    setNewTaskTitle('');
    showToast('Task added successfully.');
  }

  // COMPLETE OR REOPEN TASK

  function toggleTask(taskId) {
    const task = activeList?.tasks.find(
      (item) => item.id === taskId
    );

    if (!task) return;

    setLists((current) =>
      current.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: list.tasks.map((item) =>
                item.id === taskId
                  ? { ...item, completed: !item.completed }
                  : item
              ),
            }
          : list
      )
    );

    showToast(
      task.completed ? 'Task reopened.' : 'Task completed.'
    );
  }

  // EDIT TASK

  function startEditing(task) {
    setEditingTaskId(task.id);
    setEditingTaskTitle(task.title);
  }

  function cancelEditing() {
    setEditingTaskId(null);
    setEditingTaskTitle('');
  }

  function saveTaskEdit(taskId) {
    const title = editingTaskTitle.trim();

    if (!title) {
      showToast('Task title cannot be empty.', 'error');
      return;
    }

    setLists((current) =>
      current.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: list.tasks.map((task) =>
                task.id === taskId
                  ? { ...task, title }
                  : task
              ),
            }
          : list
      )
    );

    cancelEditing();
    showToast('Task updated successfully.');
  }

  // LOGOUT

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      showToast(
        error.message || 'Unable to log out. Please try again.',
        'error'
      );
    }
  }

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <div className="brand-icon">
            <ListTodo size={22} />
          </div>
          <span>ATF Todo</span>
        </div>

        {/* LIST NAVIGATION */}

        <div className="sidebar-section">

          <div className="sidebar-heading">
            <span>MY LISTS</span>

            <button
              className="icon-button"
              onClick={() => setShowListForm(!showListForm)}
              aria-label="Create a list"
            >
              <Plus size={18} />
            </button>
          </div>

          {showListForm && (
            <form
              className="new-list-form"
              onSubmit={createList}
            >
              <input
                autoFocus
                value={newListName}
                onChange={(event) =>
                  setNewListName(event.target.value)
                }
                placeholder="List name"
                aria-label="New list name"
              />

              <button type="submit" aria-label="Save list">
                <Check size={16} />
              </button>

              <button
                type="button"
                onClick={() => setShowListForm(false)}
                aria-label="Cancel"
              >
                <X size={16} />
              </button>
            </form>
          )}

          <nav className="list-navigation">

            {lists.map((list) => {
              const open = list.tasks.filter(
                (task) => !task.completed
              ).length;

              return (
                <div
                  key={list.id}
                  className={`list-nav-item ${
                    activeListId === list.id ? 'active' : ''
                  }`}
                >

                  <button
                    className="list-select-button"
                    onClick={() => setActiveListId(list.id)}
                  >
                    <ClipboardList size={17} />

                    <span>{list.name}</span>

                    <small>{open}</small>
                  </button>

                  <div className="list-actions">

                    <button
                      onClick={() => openRenameList(list)}
                      aria-label={`Rename ${list.name}`}
                      title="Rename list"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      onClick={() => openDeleteList(list)}
                      aria-label={`Delete ${list.name}`}
                      title="Delete list"
                    >
                      <Trash2 size={14} />
                    </button>

                  </div>
                </div>
              );
            })}

          </nav>

          {lists.length === 0 && (
            <p className="empty-sidebar">
              Create your first list.
            </p>
          )}

        </div>

        {/* USER PROFILE AND LOGOUT */}

        <div className="sidebar-bottom">

          <div className="user-profile">

            <div className="user-avatar">
              {(user?.name || user?.email || 'U')
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="user-details">
              <strong>
                {user?.name || 'Your account'}
              </strong>

              <span>{user?.email || ''}</span>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            <span>Log out</span>
          </button>

        </div>

      </aside>

      {/* MAIN DASHBOARD */}

      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>

            <h1>My tasks</h1>

            <p className="welcome-text">
              Welcome back, {user?.name?.split(' ')[0] || 'there'}.
              Let's get things done.
            </p>
          </div>

          <div className="header-summary">
            <span className="summary-label">OPEN TASKS</span>
            <strong>{totalOpenTasks}</strong>
          </div>

        </header>

        {/* ACTIVE LIST */}

        {activeList ? (

          <section className="task-section">

            <div className="task-section-heading">

              <div>
                <h2>{activeList.name}</h2>

                <p>
                  {openCount} open · {completedCount} completed
                </p>
              </div>

              <span className="task-count">
                {activeList.tasks.length} tasks
              </span>

            </div>

            {/* ADD TASK FORM */}

            <form
              className="add-task-form"
              onSubmit={addTask}
            >
              <Plus size={20} />

              <input
                value={newTaskTitle}
                onChange={(event) =>
                  setNewTaskTitle(event.target.value)
                }
                placeholder="Add a new task..."
                aria-label="New task"
              />

              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
              >
                Add task
              </button>

            </form>

            {/* TASK LIST */}

            <div className="task-list">

              {activeList.tasks.length > 0 ? (

                activeList.tasks.map((task) => (

                  <div
                    className={`task-item ${
                      task.completed ? 'completed' : ''
                    }`}
                    key={task.id}
                  >

                    <button
                      className="task-check"
                      onClick={() => toggleTask(task.id)}
                      aria-label={
                        task.completed
                          ? 'Mark as not completed'
                          : 'Mark as completed'
                      }
                    >
                      {task.completed ? (
                        <span className="checked-circle">
                          <Check size={13} />
                        </span>
                      ) : (
                        <Circle size={20} />
                      )}
                    </button>

                    {editingTaskId === task.id ? (

                      <input
                        className="edit-task-input"
                        value={editingTaskTitle}
                        onChange={(event) =>
                          setEditingTaskTitle(event.target.value)
                        }
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            saveTaskEdit(task.id);
                          }

                          if (event.key === 'Escape') {
                            cancelEditing();
                          }
                        }}
                        autoFocus
                      />

                    ) : (

                      <span className="task-title">
                        {task.title}
                      </span>

                    )}

                    <div className="task-actions">

                      {editingTaskId === task.id ? (

                        <>
                          <button
                            onClick={() => saveTaskEdit(task.id)}
                            aria-label="Save task"
                            title="Save task"
                          >
                            <Check size={16} />
                          </button>

                          <button
                            onClick={cancelEditing}
                            aria-label="Cancel editing"
                            title="Cancel editing"
                          >
                            <X size={16} />
                          </button>
                        </>

                      ) : (

                        <button
                          onClick={() => startEditing(task)}
                          aria-label="Edit task"
                          title="Edit task"
                        >
                          <Pencil size={15} />
                        </button>

                      )}

                      <button
                        onClick={() => openDeleteTask(task)}
                        aria-label="Delete task"
                        title="Delete task"
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>

                  </div>

                ))

              ) : (

                <div className="empty-tasks">

                  <div className="empty-icon">
                    <ClipboardList size={25} />
                  </div>

                  <h3>No tasks yet</h3>

                  <p>
                    Add your first task to get started.
                  </p>

                </div>

              )}

            </div>

          </section>

        ) : (

          <div className="empty-tasks no-list">

            <div className="empty-icon">
              <ClipboardList size={25} />
            </div>

            <h3>No lists yet</h3>

            <p>
              Create a list to start organising your tasks.
            </p>

            <button
              className="primary-button"
              onClick={() => setShowListForm(true)}
            >
              <Plus size={17} />
              Create a list
            </button>

          </div>

        )}

      </main>

      {/* REUSABLE MODAL */}

      <Modal
        isOpen={Boolean(dialog)}
        title={dialog?.title}
        message={dialog?.message}
        onClose={closeDialog}
        onConfirm={confirmDialog}
        confirmText={
          dialog?.type === 'rename-list'
            ? 'Save changes'
            : 'Yes, delete'
        }
        variant={
          dialog?.type === 'rename-list'
            ? 'default'
            : 'danger'
        }
      >

        {dialog?.type === 'rename-list' && (

          <input
            value={dialogValue}
            onChange={(event) =>
              setDialogValue(event.target.value)
            }
            placeholder="Enter list name"
            autoFocus
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                confirmDialog();
              }
            }}
          />

        )}

      </Modal>

      {/* REUSABLE TOAST */}

      <Toast
        message={toast?.message}
        type={toast?.type || 'success'}
        onClose={closeToast}
      />

    </div>
  );
}

export default Dashboard;
