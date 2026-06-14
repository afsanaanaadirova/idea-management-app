import { HeaderVM } from "./header.vm";
import HeaderProfile from "./Profile";

const Header = () => {
  const { header } = HeaderVM()
  return (
    <div className="bg-white shadow-sm py-4">
      <div className="container flex items-center justify-between h-20 py-0!">
        <div className="flex flex-col h-14 justify-center gap-1">
          {header.title && <h1 className="text-24px700">{header.title}</h1>}
        </div>
        <HeaderProfile />
      </div>
    </div>
  );
};

export default Header;
