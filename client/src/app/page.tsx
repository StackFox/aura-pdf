import ChatComponent from "./components/chat";
import FileUploadComponent from "./components/file-upload";

export default function Home() {
  return (
    <div className="">
      <div className="grid grid-cols-[40vw_60vw] min-h-screen w-screen">
        <div className="flex items-center justify-center min-h-screen">
          <FileUploadComponent />
        </div>
        <div className="border-l">
          <ChatComponent />
        </div>
      </div>
    </div>
  );
}
