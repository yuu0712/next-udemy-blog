// NextAuth の設定型をインポート（型安全のため）
import type { NextAuthConfig } from "next-auth";

// 認証設定オブジェクトを定義
export const authConfig = {
  // サインインページのカスタムパスを指定（デフォルトの代わりに /login を使用）
  pages: { signIn: "/login" },

  // 認証関連のコールバック関数を定義
  callbacks: {
    // 認可（authorized）コールバック：リクエストごとにアクセス制御を行う
    authorized({ auth, request: { nextUrl } }) {
      // ユーザーがログインしているかどうかを判定
      const isLoggedIn = !!auth?.user;

      // アクセス先がダッシュボード関連ページかどうかを判定
      const isOnDashboard =
        nextUrl.pathname.startsWith("/dashboard") || // /dashboard で始まるURL
        nextUrl.pathname.startsWith("/manage"); // /manage で始まるURL

      // ダッシュボード関連ページにアクセスしようとしている場合
      if (isOnDashboard) {
        // ログイン済みならアクセス許可
        if (isLoggedIn) return true;

        // 未ログインなら /login にリダイレクト
        return Response.redirect(new URL("/login", nextUrl));
      }
      // ログイン済みで /login ページにアクセスしようとしている場合
      else if (isLoggedIn && nextUrl.pathname === "/login") {
        // /dashboard にリダイレクト（ログイン後にログインページへ戻らないように）
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      // その他のページはそのままアクセス許可
      return true;
    },
  },

  // 認証プロバイダーの配列（未設定なので空）
  providers: [],

  // authConfig オブジェクトが NextAuthConfig 型に適合していることを明示
} satisfies NextAuthConfig;
