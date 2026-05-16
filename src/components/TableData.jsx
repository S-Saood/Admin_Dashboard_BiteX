import { useState } from 'react';

const users = [
  'Aman', 'Rahul', 'Priya', 'Simran', 'Karan',
  'Neha', 'Rohit', 'Anjali', 'Vikas', 'Pooja'
];

function TableData() {
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const start = (page - 1) * itemsPerPage;
  const selectedUsers = users.slice(start, start + itemsPerPage);

  return (
    <div>
      <h2>User Table</h2>
      <table border='1' cellPadding='10'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {selectedUsers.map((user, index) => (
            <tr key={index}>
              <td>{start + index + 1}</td>
              <td>{user}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '10px' }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <button
          disabled={start + itemsPerPage >= users.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default TableData;
