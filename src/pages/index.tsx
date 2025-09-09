import DataComponent from "@/components/DataComponent"; // Updated import path

export default function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to Next.js!</h1>
      <p>This is a simple Next.js project.</p>
      <DataComponent /> {/* Add the DataComponent to the view */}
    </div>
  );
}
