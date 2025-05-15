import styled from 'styled-components';

export const ModalContent = styled.div`
  padding: 2rem;
  font-size: 1.4rem;
  color: #1f2937;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

export const CheckboxRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  label {
    display: flex;
    gap: 0.8rem;
    font-weight: 500;
  }

  span {
    font-size: 1.2rem;
    color: #6b7280;
  }
`;

export const Input = styled.input`
  padding: 1rem;
  font-size: 1.4rem;
  border-radius: 0.5rem;
  border: 1px solid #cbd5e1;
  background-color: #e0f2f1;

  &::placeholder {
    color: #64748b;
  }
`;

export const Footer = styled.div`
  font-size: 1.2rem;
  color: #374151;
  margin-top: 2rem;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1.2rem;
  margin-top: 1.2rem;

  button {
    padding: 0.8rem 1.6rem;
    font-size: 1.4rem;
    border-radius: 0.4rem;
    border: none;
    cursor: pointer;

    &.primary {
      background-color: #3b82f6;
      color: white;
    }

    &:not(.primary) {
      background-color: #f3f4f6;
      color: #1f2937;
    }
  }
`;
