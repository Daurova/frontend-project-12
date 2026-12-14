import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../../app/store/useAuthStore';
import { getMessages, sendMessage } from '../api/message-api';

export const useMessages = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
    enabled: !!token,
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  // Достаем объект пользователя целиком
  const user = useAuthStore((state) => state.user);
  
  // Извлекаем строку с именем. Если user вдруг undefined, будет undefined (сервер это обработает)
  const username = user?.username; 

  return useMutation({
    mutationFn: ({ body, channelId }) =>
      // Теперь на сервер уходит строка, а не объект
      sendMessage(token, { body, channelId, username }),

    onMutate: async (newMessage) => {
      // Отменяем текущие запросы, чтобы не перезаписать оптимистичное обновление
      await queryClient.cancelQueries({ queryKey: ['messages'] });

      // Сохраняем предыдущие данные для отката
      const previousMessages = queryClient.getQueryData(['messages']);

      // Оптимистично добавляем сообщение в кеш
      queryClient.setQueryData(['messages'], (old = []) => [
        ...old,
        {
          id: `temp-${Math.random().toString(36).substring(2, 9)}`,
          body: newMessage.body,
          channelId: newMessage.channelId,
          username, // <-- Теперь здесь строка, как и ожидает компонент MessageList
          isPending: true, // флаг, что сообщение ещё не отправлено
        },
      ]);

      return { previousMessages };
    },

    onError: (err, newMessage, context) => {
      // Откатываем оптимистичное обновление при ошибке
      if (context?.previousMessages) {
        queryClient.setQueryData(['messages'], context.previousMessages);
      }
    },

    onSuccess: () => {
      // // Обновляем кеш после успешной отправки
      // queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
};