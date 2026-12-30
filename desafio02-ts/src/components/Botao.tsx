import { 
  Center,
  ChakraProvider,
  Button
} from '@chakra-ui/react'

interface IBotao {
  nome: string,
  event: () => void
}

export const Botao = ({ nome, event }: IBotao) => {
  return(
    <ChakraProvider>
      <Center>
        <Button onClick={event} colorScheme='teal' size='sm' width='100%' marginTop='20px'>
          {nome}
        </Button>
      </Center>
    </ChakraProvider>
  )
}