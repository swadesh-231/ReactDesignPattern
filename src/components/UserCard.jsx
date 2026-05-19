const UserCard = ({ user }) => {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{user.name}</h2>
      <p style={styles.username}>@{user.username}</p>
      <p style={styles.info}>{user.email}</p>
      <p style={styles.info}>{user.phone}</p>
      <p style={styles.info}>{user.website}</p>
      <div style={styles.address}>
        <strong>Address:</strong> {user.address.street}, {user.address.city}
      </div>
      <div style={styles.company}>
        <strong>Company:</strong> {user.company.name}
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    backgroundColor: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
  },
  name: {
    margin: "0 0 4px",
    fontSize: "1.1rem",
  },
  username: {
    color: "#888",
    margin: "0 0 8px",
    fontSize: "0.9rem",
  },
  info: {
    margin: "2px 0",
    fontSize: "0.88rem",
    color: "#444",
  },
  address: {
    marginTop: "8px",
    fontSize: "0.88rem",
    color: "#444",
  },
  company: {
    marginTop: "4px",
    fontSize: "0.88rem",
    color: "#444",
  },
};

export default UserCard;
