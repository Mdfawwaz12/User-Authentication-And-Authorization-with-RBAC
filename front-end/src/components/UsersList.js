import { useEffect, useState } from 'react';
import api from '../api/axios';
import './UsersList.css';

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const totalPages = Math.ceil(total / limit);

  // 🔹 Debounce search (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchUsers = async (pageNumber = 1, searchValue = '') => {
    try {
      const res = await api.get('/users', {
        params: {
          page: pageNumber,
          limit,
          search: searchValue
        }
      });

      setUsers(res.data.users);
      setTotal(res.data.total);
      setPage(res.data.page);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers(page, debouncedSearch);
  }, [page, debouncedSearch]);

  const handlePrev = () => {
    if (page > 1) setPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(prev => prev + 1);
  };

  return (
    <div>
      {/* 🔍 Toolbar */}
      <div className="users-toolbar">
        <h2>Users</h2>

        <input
          type="text"
          placeholder="Search by full name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* 📋 Users Table */}
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔁 Pagination */}
      <div className="pagination">
        <button onClick={handlePrev} disabled={page === 1}>
          Prev
        </button>

        <span>
          Page {page} of {totalPages || 1}
        </span>

        <button
          onClick={handleNext}
          disabled={page === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}
