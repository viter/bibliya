import type { JSX } from 'react';
import TextCredit from '@/components/TextCredit';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Leitura' },
  { id: 'poshuk', title: 'Busca' },
  { id: 'vyhliad', title: 'Aparência' },
  { id: 'akaunt', title: 'Conta' },
  { id: 'tsytaty', title: 'Minhas citações' },
  { id: 'pytannia', title: 'Perguntas frequentes' },
];

export default function DopomohaPt(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Como usar este site</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Leia a Bíblia na tradução do Pe. António Pereira de Figueiredo, busque as palavras de que
          precisa e salve seus versículos favoritos na sua própria coleção de citações.
        </p>
        <TextCredit className="mt-3 max-w-prose" />
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Sem conta
          </h2>
          <ul className="list-disc pl-5">
            <li>ler todos os livros</li>
            <li>buscar palavras e frases</li>
            <li>escolher o tema e as cores do site</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Com uma conta
          </h2>
          <ul className="list-disc pl-5">
            <li>selecionar versículos e copiá-los com a referência</li>
            <li>salvar citações</li>
            <li>organizá-las em categorias</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Conteúdo da ajuda" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Conteúdo
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-primary underline underline-offset-4">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="chytannia" title="Leitura">
        <Block title="Abrir um livro">
          <p>
            Na página inicial, os livros estão divididos em <strong>Antigo</strong> e{' '}
            <strong>Novo Testamento</strong>. Clique no nome de um livro para abri-lo. Para voltar à
            lista de livros, clique no botão da página inicial, no canto superior esquerdo. Em todas
            as páginas, exceto nas dos livros, você também pode clicar no título “Bíblia Sagrada”,
            no alto.
          </p>
        </Block>

        <Block title="Ir de um capítulo a outro">
          <p>
            No computador, a lista de capítulos fica sempre visível à esquerda do texto: clique em
            um capítulo e o texto rola até ele. O capítulo que você está lendo aparece em negrito.
          </p>
          <p>No celular, a lista de capítulos fica oculta. Você pode abri-la de duas maneiras:</p>
          <Bullets>
            <li>toque no ícone de menu (três linhas), no canto superior esquerdo;</li>
            <li>
              ou deslize o dedo para a <strong>direita</strong> sobre o texto. Deslize para a{' '}
              <strong>esquerda</strong> para fechá-la.
            </li>
          </Bullets>
          <p>
            O gesto precisa ser longo e horizontal, por isso a rolagem normal para cima e para baixo
            não abre o menu.
          </p>
        </Block>

        <Block title="Latim, grego e hebraico">
          <p>
            Você também pode ler todos os livros em <strong>latim</strong> (a Vulgata) e em{' '}
            <strong>grego</strong> (a Septuaginta e o Novo Testamento), e os livros da Bíblia
            hebraica em <strong>hebraico</strong>. Abra um livro, clique no ícone do livro aberto,
            no alto, e escolha um texto: o mesmo capítulo se abrirá.
          </p>
          <p>
            Nesses textos, a numeração dos capítulos e versículos é diferente em alguns pontos. A
            busca abrange apenas a tradução no idioma atual do site.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Busca">
        <Steps>
          <li>Clique no ícone da lupa, no canto superior direito.</li>
          <li>
            Digite uma palavra ou frase com pelo menos <strong>3 caracteres</strong>. Tanto faz
            escrever com ou sem acentos.
          </li>
          <li>
            Se precisar, restrinja a busca. Selecione <Ui>Antigo Testamento</Ui> ou{' '}
            <Ui>Novo Testamento</Ui>, ou então livros específicos (passe o cursor sobre uma
            abreviação para ver o nome completo).
          </li>
          <li>
            Clique em <Ui solid>Buscar</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Um testamento ou livros específicos.</strong> Ao selecionar um testamento, os
          livros escolhidos são desmarcados, e vice-versa. Se nada estiver selecionado, a busca é
          feita em toda a Bíblia.
        </Note>

        <Block title="O que você verá">
          <p>
            Primeiro aparecem os versículos com as palavras exatamente na ordem em que você as
            digitou. Depois vêm os que contêm todas as palavras e, por fim, os que contêm pelo menos
            uma. As palavras encontradas ficam destacadas em amarelo. Palavras muito curtas, como
            “de”, são ignoradas quando você também busca palavras mais longas.
          </p>
          <p>
            Clique em um versículo nos resultados e o livro se abrirá nesse ponto,{' '}
            <strong>em uma nova aba</strong>. A lista de resultados continua aberta. Se houver mais
            de 50 versículos, use os números de página abaixo da lista para ver os demais.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Aparência">
        <p>
          Dois botões perto da lupa adaptam o site à sua visão. Este navegador se lembra da sua
          escolha.
        </p>
        <Bullets>
          <li>
            <strong>Tema.</strong> O ícone da lua ou do sol alterna entre os temas claro e escuro. O
            escuro é mais confortável para ler à noite.
          </li>
          <li>
            <strong>Esquema de cores.</strong> O ícone da paleta abre 10 esquemas: Pena da
            meia-noite, Bizâncio, Pergaminho da floresta, Verdete e outros. Você pode combinar
            qualquer esquema com qualquer um dos temas.
          </li>
        </Bullets>
        <p>
          O botão ao lado mostra o idioma atual, por exemplo <Ui>PT</Ui>. Clique nele e escolha
          outro idioma para abrir a mesma página nesse idioma. No início, o site abre no idioma do
          seu navegador e depois se lembra da sua escolha.
        </p>
        <p>
          Quando você lê um livro no celular, todos esses botões ficam no menu de capítulos (veja
          acima).
        </p>
      </Section>

      <Section id="akaunt" title="Conta">
        <p>A conta só é necessária para as citações. Você pode ler e buscar sem ela.</p>

        <Block title="Criar uma conta">
          <Steps>
            <li>
              Clique no ícone da pessoa, no canto superior direito, e depois em{' '}
              <strong>Criar conta</strong>.
            </li>
            <li>
              Digite seu nome (pelo menos 2 caracteres), seu e-mail e uma senha (pelo menos 8
              caracteres). Digite a senha duas vezes.
            </li>
            <li>
              Abra o e-mail enviado pelo site e siga o link. Você entrará na sua conta
              imediatamente.
            </li>
          </Steps>
          <Note warn>
            Você só pode entrar depois de confirmar seu e-mail. Se tentar antes, o site enviará um
            novo link. Não encontrou a mensagem? Verifique a pasta de spam.
          </Note>
        </Block>

        <Block title="Entrar">
          <p>
            Digite seu e-mail e sua senha, ou use o botão <strong>Google</strong>, que não exige
            senha. Depois que você entra, o ícone da pessoa se transforma no ícone de saída. Passe o
            cursor sobre ele para ver seu nome e clique para sair.
          </p>
        </Block>

        <Block title="Senha esquecida">
          <p>
            Na página de login, clique em <strong>Esqueceu a senha?</strong>, digite seu e-mail e
            você receberá uma mensagem com um link. Abra-o para criar uma nova senha.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="Minhas citações">
        <Block title="Como salvar uma citação">
          <Steps>
            <li>Entre na sua conta e abra um livro.</li>
            <li>
              Selecione um trecho com o mouse ou com o dedo, como em qualquer página. A seleção
              precisa começar e terminar dentro dos versículos.
            </li>
            <li>
              Sobre a seleção aparece uma pequena barra com dois botões: <Ui>Copiar</Ui> e{' '}
              <Ui>Criar citação</Ui> (o ícone das aspas).
            </li>
            <li>
              Na janela <strong>Nova citação</strong>, edite o texto se precisar, escolha as
              categorias e clique em <Ui solid>Salvar</Ui>.
            </li>
          </Steps>
          <p>
            Os números dos versículos não entram no texto. Em vez disso, o site acrescenta a
            referência no final:
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Exemplo de referência: livro, capítulo, versículos
            </figcaption>
            <p className="italic">
              Texto dos versículos selecionados…{' '}
              <span className="font-medium text-primary not-italic">(Jo 3,16)</span>
            </p>
          </figure>
          <p>
            O botão <strong>Copiar</strong> da barra também copia o texto com essa referência, o que
            é prático para enviar um versículo em uma mensagem.
          </p>
          <Note>A barra de seleção só aparece quando você entrou na sua conta.</Note>
        </Block>

        <Block title="Categorias">
          <p>
            As categorias ajudam a organizar as citações por assunto, como “Oração”, “Consolo” ou
            “Para uma homilia”. Você pode criar uma na própria janela <strong>Nova citação</strong>:
            clique em <Ui>Adicionar categoria</Ui>, digite um nome e salve. Uma citação pode ter
            várias categorias.
          </p>
          <p>
            Se você não escolher nenhuma categoria, a citação vai para{' '}
            <strong>Sem categoria</strong>. Assim que você acrescentar uma categoria de verdade,
            “Sem categoria” será removida dessa citação.
          </p>
        </Block>

        <Block title="Ver e filtrar">
          <p>
            Todas as citações salvas ficam na página <strong>Citações</strong>. O botão com o ícone
            das aspas aparece na barra superior depois que você entra; no celular, ele não tem
            texto. As citações mais recentes vêm primeiro.
          </p>
          <Bullets>
            <li>
              A lista de categorias fica à direita. No celular, abra-a com o botão{' '}
              <Ui>Categorias</Ui>.
            </li>
            <li>
              Clique em uma categoria para ver só as citações dela. Você pode escolher várias para
              ver as citações de todas elas.
            </li>
            <li>Clique de novo em uma categoria para desmarcá-la.</li>
            <li>Cada citação tem um botão para copiá-la.</li>
          </Bullets>
        </Block>

        <Block title="Editar e excluir">
          <p>
            Os botões de edição ficam ocultos para que você não exclua nada sem querer. Clique no
            ícone da engrenagem acima da lista (<Ui>Editar categorias</Ui>) para mostrar:
          </p>
          <Bullets>
            <li>
              <strong>ao lado de uma citação:</strong> uma etiqueta para mudar as categorias e uma
              lixeira para excluir a citação (será pedida uma confirmação);
            </li>
            <li>
              <strong>ao lado de uma categoria:</strong> um lápis para renomeá-la e uma lixeira para
              excluí-la.
            </li>
          </Bullets>
          <p>
            Você também pode criar uma categoria com <Ui>Adicionar categoria</Ui>, abaixo da lista.
            Quando terminar, clique de novo na engrenagem.
          </p>
          <Note warn>
            <strong>Bom saber.</strong> Só é possível excluir uma categoria sem citações, por isso
            mova ou exclua as citações antes. Os nomes das categorias não podem se repetir. O texto
            de uma citação salva não pode ser alterado: exclua a citação e crie outra.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Perguntas frequentes">
        <div className="flex flex-col gap-2">
          <Faq question="A barra com “Copiar” e “Criar citação” não aparece">
            Verifique se você entrou na sua conta e se a seleção começa e termina no texto dos
            versículos, e não no título de um capítulo ou em um espaço vazio. Depois, selecione o
            texto de novo.
          </Faq>
          <Faq question="O e-mail de confirmação ou de redefinição de senha não chega">
            Espere alguns minutos e verifique a pasta de spam. Confira se você digitou o e-mail
            corretamente. Se estiver esperando a confirmação, tente entrar de novo: o site enviará
            outra mensagem.
          </Faq>
          <Faq question="A busca não encontra nada">
            Tente uma palavra mais curta ou com outra terminação e desmarque os livros e testamentos
            selecionados. A busca usa as palavras como estão escritas no texto, e esta tradução é
            antiga: por exemplo, usa “vós” em vez de “você”. Palavras com menos de 3 letras, como
            “fé”, não podem ser buscadas sozinhas.
          </Faq>
          <Faq question="O que é o aviso sobre cookies?">
            O site usa cookies de análise para entender como é utilizado. Você pode{' '}
            <strong>Aceitar</strong> ou <strong>Recusar</strong>; isso não afeta a leitura nem as
            citações.
          </Faq>
          <Faq question="O tema e as cores voltaram ao padrão">
            Essas configurações ficam salvas no navegador. Se você apagou os dados do site ou o
            abriu em outro navegador ou em uma janela privada, escolha de novo o tema e o esquema de
            cores.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
