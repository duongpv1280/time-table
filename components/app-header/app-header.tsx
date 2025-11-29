import { Container } from "lucide-react";
import Link from "next/link";
import Image from "next/image"

export default function AppHeader() {
  return (
    <Container>
      <Link href={"/"}>
        <Image
          src={`https://avatar.vercel.sh/home`}
          alt="Home"
          width={64}
          height={64}
          className="object-cover grayscale"
        />
      </Link>
    </Container>
  );
}
