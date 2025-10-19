import { useParams } from "react-router-dom";

function UserEdit() {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h2>Edit User</h2>
      <p>Editing user with ID: {id}</p>
      <form>
        <input type="text" placeholder="User name" />
        <input type="email" placeholder="Email" />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default UserEdit;
