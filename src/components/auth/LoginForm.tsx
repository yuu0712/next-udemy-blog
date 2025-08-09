// このコンポーネントはクライアントサイドで動作することを明示
"use client";

// UI カードコンポーネントをインポート（枠付きのボックス）
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ボタンコンポーネントをインポート
import { Button } from "@/components/ui/button";

// 入力フィールドコンポーネントをインポート
import { Input } from "@/components/ui/input";

// ラベルコンポーネントをインポート（フォーム項目の見出し）
import { Label } from "@/components/ui/label";

// Server Action の状態管理用フック（React 18+ の新機能）
import { useActionState } from "react";

// 認証処理を行う Server Action をインポート
import { authenticate } from "@/lib/actions/authenticate";

// ログインフォームコンポーネントを定義
export default function LoginForm() {
  // useActionState を使ってフォームの状態を管理
  // errorMessage: 認証エラー時のメッセージ
  // formAction: フォーム送信時に呼ばれる関数
  // isPending: 認証処理中かどうかのフラグ
  const [errorMessage, formAction] = useActionState(
    authenticate, // Server Action 関数
    undefined // 初期状態（エラーメッセージなし）
  );

  // UI を返す（カード形式のログインフォーム）
  return (
    <Card className="w-full max-w-md mx-auto">
      {/* カードのヘッダー部分 */}
      <CardHeader>
        <CardTitle>ログイン</CardTitle>
      </CardHeader>

      {/* カードの中身（フォーム） */}
      <CardContent>
        <form action={formAction} className="space-y-4">
          {/* メールアドレス入力欄 */}
          <div className="space-y-2">
            <Label htmlFor="email">メールアドレス</Label>
            <Input id="email" type="email" name="email" required />
          </div>

          {/* パスワード入力欄 */}
          <div className="space-y-2">
            <Label htmlFor="password">パスワード</Label>
            <Input id="password" type="password" name="password" required />
          </div>

          {/* 送信ボタン */}
          <Button type="submit" className="w-full">
            ログイン
          </Button>

          {/* エラーメッセージ表示欄（認証失敗時） */}
          <div className="flex h-8 items-end space-x-1">
            {errorMessage && (
              <div className="text-red-500">
                <p className="text-sm text-red-500">{errorMessage}</p>
              </div>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
