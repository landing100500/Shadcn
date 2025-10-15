import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid items-center justify-items-center min-h-screen">
      <h1>Hello World</h1>
      <div className="flex flex-col items-center  gap-4">
        <a href="/sign-in">Вход</a>
        <a href="/sign-up">Регистрация</a>
        <a href="/close">Закрытый контент</a>
      </div>
    </div>
  );
}
