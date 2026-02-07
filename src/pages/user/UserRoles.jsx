import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  scope,
  role,
  action,
  user,
  timestamp
) {
  return { scope, role, action, user, timestamp };
}

const rows = [
  createData('NAMYO Azerbaijan', 'National Respresentative', 'Added by', 'a.taghiyev', '13-020-2023 11:59'),
  createData('NAMYO Turiye', 'Webmaster', 'Added by', 'a.taghiyev', '13-020-2023 11:59'),
  createData('NAMYO America', 'Active Member', 'Added by', 'a.taghiyev', '13-020-2023 11:59'),
  createData('NAMYO Italiya', 'Webmaster', 'Added by', 'a.taghiyev', '13-020-2023 11:59'),
];

export default function UserRoles() {
  return (
    <TableContainer component={Paper} className="px-[52px] pt-[84px] pb-[265px]">
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell className="text-[#202021] text-[24px] font-bold">Scope</TableCell>
            <TableCell align="left" className="text-[#202021] text-[24px] font-bold">Role</TableCell>
            <TableCell align="left" className="text-[#202021] text-[24px] font-bold">Action</TableCell>
            <TableCell align="left" className="text-[#202021] text-[24px] font-bold">User</TableCell>
            <TableCell align="left" className="text-[#202021] text-[24px] font-bold">Timestamp</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.scope}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell  className='font-bold'  component="th" scope="row">
                {row.scope}
              </TableCell>
              <TableCell align="left">{row.role}</TableCell>
              <TableCell align="left">{row.action}</TableCell>
              <TableCell align="left">{row.user}</TableCell>
              <TableCell align="left">{row.timestamp}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
