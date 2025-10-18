import Image from "next/image";
import Link from "next/link";
const Icons = (linkTab, iconLink) => {
  <Link href={linkTab} className="m-5">
    <Image src={iconLink} alt="Logo" width={50} height={50} />
  </Link>;
};

export default Icons;
