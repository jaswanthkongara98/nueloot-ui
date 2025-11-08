import { Button } from "../../components/Button";
import { Header } from "../../components/Header";

 


export const Profile = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Header />
      <h2>User Profile</h2>
      <Button className="bg-primary/10 text-primary hover:bg-primary/20">Edit Profile</Button>
    </div>
  );
};