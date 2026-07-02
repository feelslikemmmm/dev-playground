import { z } from 'zod';

// 런타임 검증 + 타입 추론을 한 번에
const UserSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  nickname: z.string().min(2).max(12),
  marketingAgree: z.boolean().default(false),
});

type User = z.infer<typeof UserSchema>;

const result = UserSchema.safeParse({ id: 1, email: 'wrong', nickname: 'm' });

if (!result.success) {
  // 필드별 에러 메시지
  console.log(result.error.flatten().fieldErrors);
} else {
  const user: User = result.data;
  console.log(user);
}
