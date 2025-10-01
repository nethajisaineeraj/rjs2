import styled from 'styled-components'

export const Icon = styled.button`
  border: 0px solid;
  background-color: transparent;
  margin-right: 20px;
  color: ${props => (props.isSelected ? '#faff00' : 'white')};
`

export const TextArea = styled.textarea`
  height: 310px;
  width: 100%;
  background-color: #25262c;
  color: white;
  font-weight: ${props => (props.bold ? 'bold' : '')};
  font-style: ${props => (props.italic ? 'italic' : '')};
  text-decoration: ${props => (props.underline ? 'underline' : '')};
`
