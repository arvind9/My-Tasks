import styled from 'styled-components'

export const BgContainer = styled.div`
  display: flex;
`
export const BgTask = styled.div`
  background-color: #131213;
  width: 40%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 20px;
  align-items: center;
`
export const TaskForm = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 90%;
`
export const TaskFormHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 38px;
  font-weight: 700;
  color: #f3aa4e;
`
export const LabelInput = styled.div`
  display: flex;
  flex-direction: column;
  width: 90%;
`
export const Label = styled.label`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;
  color: #f8f8f8;
  margin-bottom: 10px;
`
export const Input = styled.input`
  width: 100%;
  height: 50px;
  margin-bottom: 25px;
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  padding-left: 15px;
  outline: none;
`
export const SelectInput = styled.select`
  width: 100%;
  height: 50px;
  margin-bottom: 25px;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 600;
  padding-left: 15px;
  outline: none;
  color: #000000;
`
export const OptionTag = styled.option`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  color: #000000;
`
export const AddBtn = styled.button`
  background-color: #f3aa4e;
  border: none;
  color: #f1f5f9;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 700;
  height: 40px;
  width: 125px;
  border-radius: 10px;
  cursor: pointer;
`
export const BgAddTask = styled.div`
  background-color: #000000;
  width: 60%;
  display: flex;
  flex-direction: column;
  padding: 20px 40px;
`
export const TagsCardHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 38px;
  font-weight: 600;
  color: #fff;
`
export const TagsListUl = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;  
  flex-wrap: wrap;
  padding: 0;
  width: 90%;
`
export const TagsListli = styled.li`
  list-style-type: none;
  display: flex;
  margin: 7px;
`
export const TagBtn = styled.button`
  background-color: ${props => (props.isActive ? '#f3aa4e' : 'transparent')};
  border: 1px solid #f1f5f9;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  color: #f1f5f9;
  padding: 10px 15px;
  padding-left: 15px;
  padding-right: 15px;
  cursor: pointer;
`
export const Heading = styled.h1`
  font-size: 30px;
  font-weight: 600;
  color: #f1f5f9;
`
export const TaskUl = styled.ul`
  height: 100vh;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  padding: 0px;
`
export const NoTaskYet = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
`
export const NoTaskP = styled.p`
  font-size: 24px;
  font-weight: 600;
  color: #f1f5f9;
  align-self: center;
  text-align: center;
  margin-top: 150px;
`
export const TaskListLi = styled.li`  
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: #323f4b;
  padding-left: 20px;
  padding-right: 20px;
  margin-bottom: 15px;
  border-radius: 10px;
`
export const TaskP = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: #f1f5f9;
`
export const TaskTag = styled.p`
  background-color: #f3aa4e;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 800;
  color: #323f4b;
  padding: 10px;
  padding-left: 15px;
  padding-right: 15px;
`
