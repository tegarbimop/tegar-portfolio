import Image from "next/image"

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center pt-20">
      
      <Image
        src="/profile.jpg"
        alt="Tegar Bimo"
        width={150}
        height={150}
        className="rounded-full mb-6"
      />

      <h1 className="text-5xl font-bold">
        Hi, I'm Tegar Bimo 👋
      </h1>

      <p className="mt-4 text-xl text-gray-400">
        Web Developer | Cloud Enthusiast
      </p>
    </section>
  )
}