// このファイル内の関数は "use server" によりサーバーサイドで実行されることを明示
"use server";

// NextAuth の signIn 関数をインポート（認証処理に使用）
import { signIn } from "@/auth";

// 認証エラーを判定するための型（NextAuth が提供）
import { AuthError } from "next-auth";

// 認証成功後にページ遷移するための関数（Next.js の navigation API）
import { redirect } from "next/navigation";

// ユーザー認証を行う非同期関数を定義
export async function authenticate(
  prevState: string | undefined, // 前回の状態（エラーメッセージなど）を受け取る
  formData: FormData // フォームから送信されたデータ（email, passwordなど）
) {
  try {
    // 認証処理を実行（"credentials" プロバイダーを使用）
    await signIn("credentials", {
      ...Object.fromEntries(formData), // FormData をオブジェクトに変換して渡す
      redirect: false, // 自動リダイレクトを無効化（手動で制御するため）
    });

    // 認証成功時に /dashboard にリダイレクト
    redirect("/dashboard");
  } catch (error) {
    // 認証エラーの場合（AuthError 型のインスタンスかどうかを判定）
    if (error instanceof AuthError) {
      switch (error.type) {
        // 認証情報が間違っている場合のエラーメッセージ
        case "CredentialsSignin":
          return "メールアドレスまたはパスワードが正しくありません。";
        // その他の認証エラー
        default:
          return "エラーが発生しました。";
      }
    }
    // 予期しないエラーはそのまま投げる（ログなどで確認するため）
    throw error;
  }
}
