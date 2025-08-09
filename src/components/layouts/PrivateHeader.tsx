// Next.js の Link コンポーネントをインポート（ページ遷移に使用）
import Link from "next/link";

// ナビゲーションメニュー関連の UI コンポーネントをインポート（カスタムUI）
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

// ユーザー設定表示用のコンポーネント（右側に表示される設定など）
import Setting from "./Setting";

// 認証情報を取得する関数（NextAuth のラッパー）
import { auth } from "@/auth";

// 認証済みユーザー専用のヘッダーコンポーネントを定義（非同期関数）
export default async function PrivateHeader() {
  // 現在のセッション情報を取得（ログインユーザーの情報）
  const session = await auth();

  // セッションが存在しない、または email がない場合はエラーを投げる（不正アクセス防止）
  if (!session?.user?.email) throw new Error("不正なリクエストです");

  // 認証済みユーザー向けのヘッダーを返す
  return (
    <header className="border-b bg-blue-200">
      {/* ヘッダーの中身を中央寄せで配置 */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* 左側のナビゲーションメニュー */}
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              {/* ダッシュボードへのリンク（Next.js の Link を使用） */}
              <Link href="/dashboard" legacyBehavior passHref>
                <NavigationMenuLink className="font-bold text-xl">
                  管理ページ
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* 右側に設定コンポーネントを表示（ログインユーザー情報を渡す） */}
        <Setting session={session} />
      </div>
    </header>
  );
}
