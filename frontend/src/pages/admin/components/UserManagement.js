import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Button,
  Box,
  CircularProgress,
} from '@mui/material';

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data.users);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      setUpdating(userId);
      await api.put(`/users/${userId}/role`, { role: newRole });
      setUsers(users.map(u => u._id === userId ? { ...u, role: newRole } : u));
      setUpdating(null);
    } catch (error) {
      console.error('Error updating user:', error);
      setUpdating(null);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><strong>Name</strong></TableCell>
            <TableCell><strong>Email</strong></TableCell>
            <TableCell><strong>Roll Number</strong></TableCell>
            <TableCell><strong>Role</strong></TableCell>
            <TableCell><strong>Action</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users?.map((user) => (
            <TableRow key={user._id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.rollNumber}</TableCell>
              <TableCell>
                <Select
                  value={user.role}
                  onChange={(e) => updateUserRole(user._id, e.target.value)}
                  disabled={updating === user._id}
                >
                  <MenuItem value="PARTICIPANT">Participant</MenuItem>
                  <MenuItem value="CAPTAIN">Captain</MenuItem>
                  <MenuItem value="WARDEN">Warden</MenuItem>
                  <MenuItem value="COORDINATOR">Coordinator</MenuItem>
                  <MenuItem value="ADMIN">Admin</MenuItem>
                </Select>
              </TableCell>
              <TableCell>
                <Button size="small" variant="outlined">
                  Details
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default UserManagement;
