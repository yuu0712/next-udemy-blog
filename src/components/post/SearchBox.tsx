// クライアントコンポーネントであることを明示（Next.js 特有）
"use client";

// UI用の Input コンポーネントをインポート
import { Input } from "@/components/ui/input";
// React の useState, useEffect をインポート（状態管理と副作用）
import { useState, useEffect } from "react";
// ルーターを使うためのフック（クライアントサイドのページ遷移用）
import { useRouter } from "next/navigation";

// 検索ボックス用コンポーネントを定義
export default function SearchBox() {
  // 入力中の検索文字列の状態を管理
  const [search, setSearch] = useState("");
  // デバウンス後の検索文字列を管理（一定時間入力が止まった後の値）
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // ルーターのインスタンスを取得
  const router = useRouter();

  // 検索文字列の変更を検知して、500ms 後に debouncedSearch に反映
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search); // 一定時間入力がなければ反映
    }, 500); // 500ms 待つ

    return () => clearTimeout(timer); // 前のタイマーをクリア（デバウンス処理）
  }, [search]); // search が変更されるたびに実行

  // debouncedSearch の変更時にページ遷移を行う
  useEffect(() => {
    if (debouncedSearch.trim()) {
      // 空白を除いた検索文字があればクエリ付きトップページに遷移
      router.push(`/?search=${debouncedSearch.trim()}`);
    } else {
      // 検索が空の場合はトップページへ
      router.push("/");
    }
  }, [debouncedSearch, router]); // 依存配列：debouncedSearch または router が変わったら実行

  // JSX を返す：検索用インプットフィールド
  return (
    <>
      <Input
        placeholder="記事を検索..." // プレースホルダーのテキスト
        className="w-[200px] lg:w-[300px]" // レスポンシブな幅設定（Tailwind CSS）
        value={search} // 入力値を状態とバインド
        onChange={(e) => setSearch(e.target.value)} // 入力が変わるたびに状態を更新
      />
    </>
  );
}
