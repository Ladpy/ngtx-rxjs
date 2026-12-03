export const TOGGLE_TASK = 'TOGGLE_TASK';

export const toggleTask = (projectId, taskId) => ({
  type: TOGGLE_TASK,
  payload: { projectId, taskId },
});

export default function reducer(state, action) {
  switch (action.type) {
    case TOGGLE_TASK: {
      const { projectId, taskId } = action.payload;
      return {
        ...state,
        projects: state.projects.map((project) => (project.id !== projectId ? project : {
          ...project,
          tasks: project.tasks.map((task) => (task.id !== taskId ? task : {
            ...task,
            done: !task.done,
          })),
        })),
      };
    }
    default:
      return state;
  }
}
