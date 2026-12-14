import { Stack, Text } from '@mantine/core';

export function MessageList({ messages }) {
  return (
    <Stack gap="xs" style={{ flex: 1, overflow: 'auto' }}>
      {messages?.map((msg) => {
        // Универсально достаём имя автора: строка или объект
        const authorName =
          typeof msg.username === 'string'
            ? msg.username
            : msg.username?.username ?? 'unknown';

        return (
          <div key={msg.id}>
            <Text fw={500}>{authorName}</Text>
            <Text>{msg.body}</Text>
          </div>
        );
      })}
    </Stack>
  );
}