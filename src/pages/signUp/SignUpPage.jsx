import { Paper, Title, Text, Container } from '@mantine/core';
// import { Navigate, Link } from 'react-router-dom';
// import { useAuthStore } from '../../app/store/useAuthStore';
import SignUpForm  from '../../features/auth/ui/SignUpForm';

function SignUpPage() {


  return (
    <Container size={420} my={40}>
      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <Title order={2} ta="center" mb="lg">
          Регистрация
        </Title>
        <SignUpForm />
        <Text c="dimmed" size="sm" ta="center" mt="md">
          Уже есть аккаунт?{' '}
        </Text>
      </Paper>
    </Container>
  );
}

export default SignUpPage