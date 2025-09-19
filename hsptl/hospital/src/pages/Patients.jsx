// src/pages/Patients.jsx
import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

const initialPatients = [
  {
    id: 1,
    name: "John Doe",
    age: 32,
    gender: "Male",
    contact: "9876543210",
    address: "123 Main St",
    lastVisit: "2025-08-10",
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 28,
    gender: "Female",
    contact: "9123456789",
    address: "456 Park Ave",
    lastVisit: "2025-08-20",
  },
];

export default function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add"); // 'add' or 'edit' or 'view'
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: "",
    lastVisit: "",
  });

  // open dialog for add
  const handleOpenAdd = () => {
    setMode("add");
    setForm({
      name: "",
      age: "",
      gender: "",
      contact: "",
      address: "",
      lastVisit: "",
    });
    setSelectedId(null);
    setOpen(true);
  };

  // open dialog for edit or view
  const handleOpenEdit = (id) => {
    const p = patients.find((x) => x.id === id);
    if (!p) return;
    setMode("edit");
    setForm({
      name: p.name || "",
      age: p.age || "",
      gender: p.gender || "",
      contact: p.contact || "",
      address: p.address || "",
      lastVisit: p.lastVisit || "",
    });
    setSelectedId(id);
    setOpen(true);
  };

  const handleOpenView = (id) => {
    const p = patients.find((x) => x.id === id);
    if (!p) return;
    setMode("view");
    setForm({
      name: p.name || "",
      age: p.age || "",
      gender: p.gender || "",
      contact: p.contact || "",
      address: p.address || "",
      lastVisit: p.lastVisit || "",
    });
    setSelectedId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleAdd = () => {
    // basic validation
    if (!form.name || !form.contact) {
      alert("Please include at least name and contact.");
      return;
    }
    const newPatient = {
      id: patients.length ? Math.max(...patients.map((p) => p.id)) + 1 : 1,
      ...form,
    };
    setPatients((prev) => [...prev, newPatient]);
    handleClose();
  };

  const handleSaveEdit = () => {
    if (!selectedId) return;
    setPatients((prev) =>
      prev.map((p) => (p.id === selectedId ? { ...p, ...form } : p))
    );
    handleClose();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this patient?")) return;
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  // filtered rows by search
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.contact && p.contact.includes(q)) ||
        (p.id && String(p.id) === q)
    );
  }, [patients, search]);

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: "Name", flex: 1, minWidth: 150 },
    { field: "age", headerName: "Age", width: 100, type: "number" },
    { field: "gender", headerName: "Gender", width: 120 },
    { field: "contact", headerName: "Contact", width: 160 },
    { field: "lastVisit", headerName: "Last Visit", width: 140 },
    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const id = params.row.id;
        return (
          <Stack direction="row" spacing={1}>
            <Tooltip title="View">
              <IconButton
                size="small"
                color="primary"
                onClick={() => handleOpenView(id)}
              >
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <IconButton
                size="small"
                color="inherit"
                onClick={() => handleOpenEdit(id)}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                color="error"
                onClick={() => handleDelete(id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];

  return (
    <Box p={3}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
        gap={2}
      >
        <Typography variant="h5" fontWeight="bold">
          Patients
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <TextField
            size="small"
            placeholder="Search by name, id or contact"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{ whiteSpace: "nowrap" }}
          >
            Add Patient
          </Button>
        </Box>
      </Box>

      <Box sx={{ height: 420, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={7}
          rowsPerPageOptions={[5, 7, 10]}
          disableSelectionOnClick
          getRowId={(row) => row.id}
        />
      </Box>

      {/* Dialog for Add / Edit / View */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ m: 0, p: 2 }}>
          {mode === "add" && "Add New Patient"}
          {mode === "edit" && "Edit Patient"}
          {mode === "view" && "Patient Details"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
            size="large"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
            <TextField
              label="Age"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
            <TextField
              label="Gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
            <TextField
              label="Contact"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
            <TextField
              label="Address"
              name="address"
              value={form.address}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
            <TextField
              label="Last Visit (YYYY-MM-DD)"
              name="lastVisit"
              value={form.lastVisit}
              onChange={handleChange}
              fullWidth
              disabled={mode === "view"}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={handleClose}>
            Close
          </Button>

          {mode === "add" && (
            <Button variant="contained" onClick={handleAdd}>
              Add
            </Button>
          )}

          {mode === "edit" && (
            <Button variant="contained" onClick={handleSaveEdit}>
              Save
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
}

