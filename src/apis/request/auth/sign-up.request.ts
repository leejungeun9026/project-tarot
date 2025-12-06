export default interface SignUpRequestDTO {
  username: string;
  certificationNum: string;
  password: string;
  name: string;
  provider: string;
  prividerId: string;
  agreedTermIds: Array<string>;
}