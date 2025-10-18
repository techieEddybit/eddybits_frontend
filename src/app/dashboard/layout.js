import Sidebar from "@/src/components/sidebar";
import Navbar from "@/src/components/navbar";
import { SidebarProvider } from "@/src/utils/SidebarContext";

export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar />
        <div className="flex flex-col w-full h-full overflow-auto">
          <Navbar />
          <div className="p-6">{children}</div>
        </div>
      </div>
    </SidebarProvider>
  );
}
