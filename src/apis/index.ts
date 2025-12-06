import axios, { AxiosResponse } from "axios";
import { CheckCertificationRequestDTO, EmailCertificationRequestDTO, IdCheckRequestDTO, SignUpRequestDTO } from "./request/auth";
import { ResponseDTO } from "./response";
import { CheckCertificationResponseDTO, EmailCertificationResponseDTO, IdCheckResponseDTO, SignUpResponseDTO } from "./response/auth";


const responseHandler = <T>(response: AxiosResponse<any, any>) => {
  const responseBody: T = response.data;
  return responseBody;
}
const errorHandler = (error: any) => {
  if (!error.response || !error.response.data) return null;
  const responseBody: ResponseDTO = error.response.data;
  return responseBody;
}


const DOMAIN = 'http://localhost:8085';
const API_DOMAIN = `${DOMAIN}/api`;

const TERMS_URL = () => `${API_DOMAIN}/terms`
const ID_CHECTK_URL = () => `${API_DOMAIN}/auth/id-check`;
const EMAIL_CERTIFICATION_URL = () => `${API_DOMAIN}/auth/email-certification`;
const CHECK_CERTIFICATION_URL = () => `${API_DOMAIN}/auth/check-certification`;
const SIGN_UP_URL = () => `${API_DOMAIN}/auth/sign-up`;


// 약관
export const termsRequest = async () => {
  const result = await axios.get(TERMS_URL())
    .then(res => res.data)
    .catch(err => console.log(err))
  return result;
}


// idcheck(미사용)
export const idCheckRequest = async (requestBody: IdCheckRequestDTO) => {
  const result = await axios.post(ID_CHECTK_URL(), requestBody)
    .then(responseHandler<IdCheckResponseDTO>)
    .catch(errorHandler)
  return result;
}

// 이메일 검증
export const emailCertificationRequest = async (requestBody: EmailCertificationRequestDTO) => {
  const result = await axios.post(EMAIL_CERTIFICATION_URL(), requestBody)
    .then(responseHandler<EmailCertificationResponseDTO>)
    .catch(errorHandler)
  return result;
}

// 이메일 인증코드
export const checkCertificationRequest = async (requestBody: CheckCertificationRequestDTO) => {
  const result = await axios.post(CHECK_CERTIFICATION_URL(), requestBody)
    .then(responseHandler<CheckCertificationResponseDTO>)
    .catch(errorHandler)
  return result;
}

// 회원가입
export const signUpRequest = async (requestBody: SignUpRequestDTO) => {
  console.log(requestBody)
  const result = await axios.post(SIGN_UP_URL(), requestBody)
    .then(responseHandler<SignUpResponseDTO>)
    .catch(errorHandler)
  return result;
}

