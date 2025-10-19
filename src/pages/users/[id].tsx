import { useParams } from "react-router-dom";

function UserDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h2>User Detail</h2>
      <p>User ID: {id}</p>
      <p>This is the detail page for user with ID: {id}</p>
    </div>
  );
}

export default UserDetail;
