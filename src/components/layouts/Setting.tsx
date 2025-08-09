// ドロップダウンメニュー関連の UI コンポーネントをインポート
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ボタンコンポーネントをインポート（UI ライブラリのカスタムボタン）
import { Button } from "@/components/ui/button";

// ログアウト処理を行う関数（NextAuth の signOut）
import { signOut } from "@/auth";

// セッション情報の型をインポート（NextAuth の Session 型）
import { Session } from "next-auth";

// Setting コンポーネントを定義（ログインユーザーの名前表示とログアウト機能）
export default function Setting({ session }: { session: Session }) {
  // ログアウト処理を行う関数（非同期）
  const handleLogout = async () => {
    "use server"; // この関数はサーバーサイドで実行されることを明示
    await signOut(); // サインアウト処理を実行
  };

  // UI を返す（ドロップダウンメニュー形式）
  return (
    <DropdownMenu>
      {/* メニューを開くトリガー（ユーザー名を表示するボタン） */}
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="font-medium">
          {session.user?.name} {/* ログインユーザーの名前を表示 */}
        </Button>
      </DropdownMenuTrigger>

      {/* メニューの中身（ログアウト項目） */}
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={handleLogout} className="cursor-point">
          ログアウト
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
