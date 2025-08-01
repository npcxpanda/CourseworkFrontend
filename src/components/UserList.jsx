import { List, ListItem, IconButton } from '@mui/material';
import { Delete } from '@mui/icons-material';

const UserList = ({ title, users, onDelete }) => (
  <>
    <h3>{title}</h3>
    <List>
      {users.map((u, i) => (
        <ListItem
          key={i}
          secondaryAction={
            <IconButton onClick={() => onDelete(i)}>
              <Delete />
            </IconButton>
          }
        >
          {u.name} — {u.email}
        </ListItem>
      ))}
    </List>
  </>
);

export default UserList;
