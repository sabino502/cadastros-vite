import { useState, useEffect } from 'react';
import './App.css';

type TitleProps = {
  children: string;
  size?: 'pequeno' | 'grande';
  handleOnClick?: () => void;
};

const Title = ({ children, size = 'pequeno', handleOnClick }: TitleProps) => {
  return (
    <h1
      style={{
        fontSize: size == 'pequeno' ? '1rem' : '1.75rem',
      }}
      onClick={handleOnClick}
    >
      {children}
    </h1>
  );
};

type LabelProps = {
  children: string;
  forID: string;
};

const Label = ({ children, forID }: LabelProps) => {
  return <label htmlFor={forID}>{children}</label>;
};

type InputProps = {
  text: string;
  type: string;
  value: string | number;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  className: string;
};

const Input = ({
  text,
  type,
  handleOnChange,
  id,
  className,
  value,
}: InputProps) => {
  return (
    <input
      value={value}
      id={id}
      type={type}
      placeholder={text}
      className={className}
      onChange={handleOnChange}
    />
  );
};

type ButtonProps = {
  children: string;
  type: 'button' | 'reset' | 'submit';
};

const Button = ({ children, type = 'button' }: ButtonProps) => {
  return <button type={type}>{children}</button>;
};

type cadastro = {
  nome: string;
  idade: number | string;
  email: string;
};

const App = () => {
  const [nome, setNome] = useState<string>('');
  const [idade, setIdade] = useState<number | null | string>();
  const [email, setEmail] = useState<string>('');

  const [confirmNome, setConfirmNome] = useState<boolean | null>(null);
  const [confirmIdade, setConfirmIdade] = useState<boolean | null>(null);
  const [confirmEmail, setConfirmEmail] = useState<boolean | null>(null);

  const [cadastros, setCadastro] = useState<cadastro[]>([]);

  useEffect(() => {
    let intervalo = setTimeout(() => {
      if (nome.length == 0 && confirmNome == null) return;

      if (nome.trim().length >= 3) setConfirmNome(true);
      else setConfirmNome(false);
    }, 1000);

    return () => clearTimeout(intervalo);
  }, [nome]);

  useEffect(() => {
    let intervalo = setTimeout(() => {
      if (idade == null && confirmIdade == null) return;

      if (idade > 0 && idade != null) setConfirmIdade(true);
      else setConfirmIdade(false);
    }, 1000);

    return () => clearTimeout(intervalo);
  }, [idade]);
  useEffect(() => {
    let intervalo = setTimeout(() => {
      if (email.length == 0 && confirmEmail == null) return;

      if (email.trim().length > 0 && email.includes('@')) setConfirmEmail(true);
      else setConfirmEmail(false);
    }, 1000);

    return () => clearTimeout(intervalo);
  }, [email]);

  return (
    <div className="body">
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (confirmNome && confirmIdade && confirmEmail) {
            setCadastro((prev) => [
              ...prev,
              {
                nome: nome,
                idade: idade,
                email: email,
              },
            ]);

            setNome('');
            setIdade(null);
            setEmail('');

            setConfirmNome(null);
            setConfirmIdade(null);
            setConfirmEmail(null);
          }
        }}
      >
        <Title size="grande">Cadastro</Title>

        <div className="campo">
          <Label forID="nome">Nome</Label>
          <Input
            id="nome"
            type="text"
            value={nome}
            text="minimo de 3 caracteres"
            handleOnChange={(e) => setNome(e.target.value)}
            className={
              confirmNome == null
                ? 'input'
                : confirmNome == true
                ? 'input-valid'
                : 'input-invalid'
            }
          />
        </div>

        <div className="campo">
          <Label forID="idade">Idade</Label>
          <Input
            id="idade"
            type="number"
            value={idade ?? ''}
            text="Ex.: 16"
            handleOnChange={(e) =>
              setIdade(e.target.value !== '' ? Number(e.target.value) : null)
            }
            className={
              confirmIdade == null
                ? 'input'
                : confirmIdade == true
                ? 'input-valid'
                : 'input-invalid'
            }
          />
        </div>

        <div className="campo">
          <Label forID="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={email}
            text="example@example.com"
            handleOnChange={(e) => setEmail(e.target.value)}
            className={
              confirmEmail == null
                ? 'input'
                : confirmEmail == true
                ? 'input-valid'
                : 'input-invalid'
            }
          />
        </div>

        <Button type="submit">CADASTRAR</Button>
      </form>
      <ul>
        {cadastros.map((cadastro, key) => (
          <li>
            <p key={key}>{cadastro.nome}</p>
            <p key={key}>{cadastro.idade}</p>
            <p key={key}>{cadastro.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
