import useFetchUsers from "../hooks/useFetchUsers";
import UserList from "./UserList";

const UserContainer = () => {
  const { users, loading, error } = useFetchUsers();

  return <UserList users={users} loading={loading} error={error} />;
};

export default UserContainer;
