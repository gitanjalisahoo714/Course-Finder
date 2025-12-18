import useAuth from "../context/useAuth";
import useBookmarks from "../context/useBookmarks";

const Profile = () => {
  const { user } = useAuth();
  const { bookmarks } = useBookmarks();

  if (!user) return <div className="page">Please login first</div>;

  return (
    <div className="page">
      <h1>{user.name}'s Profile</h1>
      <h3>Bookmarked Courses</h3>
      {bookmarks.length === 0 && <p>No bookmarks yet</p>}
      {bookmarks.map((c) => (
        <p key={c.id}>⭐ {c.name}</p>
      ))}
    </div>
  );
};

export default Profile;
