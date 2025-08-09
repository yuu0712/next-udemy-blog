// NextAuthライブラリをインポート（認証機能の中心）
import NextAuth from "next-auth";

// 認証設定（authConfig）を外部ファイルからインポート
import { authConfig } from "./auth.config";

// Credentialsプロバイダーをインポート（メールとパスワードによる認証を可能にする）
import Credentials from "next-auth/providers/credentials";

// 入力バリデーション用のZodライブラリをインポート
import { z } from "zod";

// Prismaクライアントをインポート（データベース操作用）
import { prisma } from "./lib/prisma";

// パスワードのハッシュ化と照合に使うbcryptjsをインポート
import bcryptjs from "bcryptjs";

// 指定されたメールアドレスのユーザーをデータベースから取得する非同期関数
async function getUser(email: string) {
  return await prisma.user.findUnique({
    where: { email: email }, // emailをキーにユーザーを検索
  });
}

// NextAuthの設定を初期化し、auth/signIn/signOut/handlersをエクスポート
export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig, // 外部から読み込んだ基本設定を展開

  providers: [
    // 認証プロバイダーとしてCredentials（メール＋パスワード）を設定
    Credentials({
      async authorize(credentials) {
        // 入力されたcredentialsをZodでバリデーション
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(8) })
          .safeParse(credentials);

        // バリデーションが成功した場合のみ処理を続行
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data; // emailとpasswordを取得
          const user = await getUser(email); // データベースからユーザーを取得
          if (!user) return null; // ユーザーが存在しない場合はnullを返す

          // 入力されたパスワードと保存されたハッシュを照合
          const passwordsMatch = await bcryptjs.compare(
            password,
            user.password
          );

          // パスワードが一致すればユーザー情報を返す
          if (passwordsMatch) return user;
        }

        // バリデーション失敗または認証失敗の場合はnullを返す
        return null;
      },
    }),
  ],

  callbacks: {
    // セッション情報をカスタマイズするコールバック関数
    async session({ session, token }) {
      if (session.user) {
        // セッションのuserオブジェクトにID、名前、メールを設定
        session.user.id = (token.id || token.sub || "") as string;
        session.user.name = token.name ?? "";
        session.user.email = token.email ?? "";
      }
      return session; // 更新されたセッションを返す
    },
  },
});
