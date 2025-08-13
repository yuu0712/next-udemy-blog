"use server"; // このファイルがサーバー側で実行されることを示す Next.js のディレクティブ

import { registerSchema } from "@/validations/user"; // ユーザー登録用のバリデーションスキーマをインポート
import { prisma } from "@/lib/prisma"; // Prisma クライアントをインポート（DB操作用）
import bcryptjs from "bcryptjs"; // パスワードのハッシュ化ライブラリをインポート
import { signIn } from "@/auth"; // 認証処理用の signIn 関数をインポート
import { redirect } from "next/navigation"; // ページ遷移用の関数をインポート
import { ZodError } from "zod"; // Zod のバリデーションエラー型をインポート

type ActionState = {
  success: boolean; // 成功したかどうかのフラグ
  errors: Record<string, string[]>; // フィールドごとのエラーメッセージ
};

// バリデーションエラー処理関数
function handleValidationError(error: ZodError): ActionState {
  const { fieldErrors, formErrors } = error.flatten(); // エラーをフィールド単位とフォーム単位に分解
  const castedFieldErrors = fieldErrors as Record<string, string[]>; // 型を明示的にキャスト

  // パスワード確認の不一致などは formErrors に入るため、confirmPassword に割り当てる
  if (formErrors.length > 0) {
    return {
      success: false,
      errors: { ...fieldErrors, confirmPassword: formErrors }, // confirmPassword にフォームエラーを追加
    };
  }

  return { success: false, errors: castedFieldErrors }; // 通常のフィールドエラーを返す
}

// カスタムエラー処理関数（DB重複など）
function handleError(customErrors: Record<string, string[]>): ActionState {
  return { success: false, errors: customErrors }; // 指定されたエラーをそのまま返す
}

// ユーザー作成処理（フォーム送信時に呼び出される）
export async function createUser(
  prevState: ActionState, // 前回の状態（エラーなど）
  formData: FormData // フォームデータ
): Promise<ActionState> {
  // フォームから必要なフィールドを抽出
  const rawFormData = Object.fromEntries(
    ["name", "email", "password", "confirmPassword"].map((field) => [
      field,
      formData.get(field) as string, // 各フィールドの値を取得
    ])
  ) as Record<string, string>; // 型を明示的に指定

  // 入力値のバリデーションを実行
  const validationResult = registerSchema.safeParse(rawFormData);
  if (!validationResult.success) {
    return handleValidationError(validationResult.error); // バリデーション失敗時の処理
  }

  // メールアドレスの重複チェック（DBに既存ユーザーがいるか確認）
  const existingUser = await prisma.user.findUnique({
    where: { email: rawFormData.email },
  });
  if (existingUser) {
    return handleError({
      email: ["このメールアドレスはすでに登録されています。"], // 重複エラーを返す
    });
  }

  // パスワードをハッシュ化して保存
  const hashedPassword = await bcryptjs.hash(rawFormData.password, 12);

  // 新しいユーザーを DB に作成
  await prisma.user.create({
    data: {
      name: rawFormData.name,
      email: rawFormData.email,
      password: hashedPassword,
    },
  });

  // 認証処理（ログイン）を実行
  await signIn("credentials", {
    ...Object.fromEntries(formData), // フォームデータを渡す
    redirect: false, // 自動リダイレクトは無効化
  });

  // ダッシュボードページへリダイレクト
  redirect("/dashboard");
}
