import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import {
  fetchTodosRequest,
  addTodoRequest,
  deleteTodoRequest,
  toggleTodoRequest,
  editTodoRequest,
  clearTodosRequest,
} from "../store/todosSlice";
import { type RootState, type AppDispatch } from "../store/store";

export const TodoApp: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.todos,
  );

  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  // 1. Завантаження при першому рендері
  useEffect(() => {
    dispatch(fetchTodosRequest());
  }, [dispatch]);

  // 2. Додавання
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    dispatch(addTodoRequest(newTitle.trim()));
    setNewTitle("");
  };

  // Початок редагування
  const startEditing = (id: string, currentTitle: string) => {
    setEditingId(id);
    setEditingText(currentTitle);
  };

  // 5. Збереження редагування
  const saveEdit = (id: string) => {
    if (!editingText.trim()) return;
    dispatch(editTodoRequest({ id, title: editingText.trim() }));
    setEditingId(null);
    setEditingText("");
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4, p: 2 }}>
      <Typography variant="h4" gutterBottom>
        TODO з Redux-Saga
      </Typography>

      {/* Форма додавання */}
      <Stack
        component="form"
        onSubmit={handleAdd}
        direction="row"
        spacing={1}
        mb={2}
      >
        <TextField
          fullWidth
          size="small"
          label="Нове завдання"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <Button type="submit" variant="contained" disabled={loading}>
          Додати
        </Button>
      </Stack>

      {/* Панель управління: завантажити заново / очистити */}
      <Stack direction="row" spacing={1} mb={2}>
        <Button
          variant="outlined"
          size="small"
          onClick={() => dispatch(fetchTodosRequest())}
          disabled={loading}
        >
          Завантажити
        </Button>
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={() => dispatch(clearTodosRequest())}
          disabled={loading || items.length === 0}
        >
          Очистити все
        </Button>
        {loading && <CircularProgress size={24} />}
      </Stack>

      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}

      {/* Список завдань */}
      <List>
        {items.map((todo) => (
          <ListItem
            key={todo.id}
            divider
            secondaryAction={
              editingId === todo.id ? (
                <>
                  <IconButton onClick={() => saveEdit(todo.id)} color="success">
                    <CheckIcon />
                  </IconButton>
                  <IconButton onClick={() => setEditingId(null)}>
                    <CloseIcon />
                  </IconButton>
                </>
              ) : (
                <>
                  <IconButton
                    onClick={() => startEditing(todo.id, todo.title)}
                    disabled={loading}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => dispatch(deleteTodoRequest(todo.id))}
                    color="error"
                    disabled={loading}
                  >
                    <DeleteIcon />
                  </IconButton>
                </>
              )
            }
          >
            {/* 4. Відмітка про виконання */}
            <Checkbox
              checked={todo.completed}
              onChange={() => dispatch(toggleTodoRequest(todo.id))}
              disabled={loading}
            />

            {editingId === todo.id ? (
              <TextField
                size="small"
                fullWidth
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit(todo.id)}
                autoFocus
              />
            ) : (
              <ListItemText
                primary={todo.title}
                sx={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "text.secondary" : "text.primary",
                }}
              />
            )}
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
