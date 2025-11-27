import Features from "@/components/Features/Features";
import Banner from "@/components/Header/Banner";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex-col">
        <Banner></Banner>
        <Features></Features>
      </div>
    </div>
  );
}
