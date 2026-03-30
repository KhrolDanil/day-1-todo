const URL = "http://localhost:3001/tasks";

const headers = {
  "Content-Type": "application/json",
};

const serverAPI = {
  getAll: () => {
    return fetch(URL)
      .then((response) => response.json())
      .catch((error) => {
        console.log("error", error);
        return [];
      });
  },

  getById: (id) => {
    return fetch(`${URL}/${id}`).then((response) => response.json());
  },

  add: (task) => {
    return fetch(URL, {
      method: "POST",
      headers,
      body: JSON.stringify(task),
    }).then((response) => response.json());
  },

  delete: (id) => {
    return fetch(`${URL}/${id}`, {
      method: "DELETE",
    });
  },

  deleteAll: (tasks) => {
    return Promise.all(
      tasks.map(({ id }) => {
        return serverAPI.delete(id);
      }),
    );
  },

  toggleComplete: (id, isDone) => {
    return fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ isDone }),
    });
  },
};

export default serverAPI;

// useEffect срабатывает один раз при загрузке страницы
// TasksAPI.getById загружает данные задачи по id
