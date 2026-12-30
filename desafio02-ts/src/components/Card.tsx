import { 
  Center,
  ChakraProvider,
  Input,
  Box,
} from '@chakra-ui/react'
import { Botao } from './Botao'
import { login } from '../services/login'

interface ICard {
  titulo: string,
  // event: () => {}
}

export const Card = ({ titulo }: ICard) => {
  return(
    <ChakraProvider>
      <Box minHeight='100vh' background='#1a1586' padding='25px'>
        <Box background='#fff' borderRadius='25px' padding='15px'>
          <Center marginBottom='25px' fontWeight='bold'>
            <h2>{titulo}</h2>
          </Center>
          <Input placeholder='email'/>
          <Input placeholder='senha'/>

          <Botao nome='Entrar' event={login}/>
        </Box>
      </Box>
    </ChakraProvider>
  )
}