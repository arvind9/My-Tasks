import {Component} from 'react'
import {v4} from 'uuid'
import {
  BgContainer,
  BgTask,
  TaskForm,
  TaskFormHeading,
  LabelInput,
  Label,
  Input,
  SelectInput,
  OptionTag,
  AddBtn,
  BgAddTask,
  TagsCardHeading,
  TagsListUl,
  TagsListli,
  TagBtn,
  Heading,
  TaskUl,
  NoTaskYet,
  NoTaskP,
  TaskListLi,
  TaskP,
  TaskTag,
} from './styledComponents'

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class Home extends Component {
  state = {
    inputText: '',
    inputTag: tagsList[0].optionId,
    taskList: [],
    activeTag: 'INITIAL',
  }

  onChangeInput = event => {
    this.setState({inputText: event.target.value})
  }

  onChangeTag = event => {
    this.setState({inputTag: event.target.value})
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {inputText, inputTag} = this.state
    const newTask = {
      id: v4(),
      task: inputText,
      tag: inputTag,
    }
    if (inputText.length !== 0) {
      this.setState(prevState => ({
        taskList: [...prevState.taskList, newTask],
        inputText: '',
        inputTag: tagsList[0].optionId,
      }))
    }
  }

  onClickActiveTag = event => {
    this.setState(prevState => ({
      activeTag:
        prevState.activeTag === event.target.value
          ? 'INITIAL'
          : event.target.value,
    }))
  }

  renderTaskCard = () => {
    const {taskList, activeTag} = this.state
    const filterTaskList =
      activeTag === 'INITIAL'
        ? taskList
        : taskList.filter(each => each.tag === activeTag)
    return (
      <>
        {filterTaskList.map(each => (
          <TaskListLi key={each.id}>
            <TaskP>{each.task}</TaskP>
            <TaskTag>{each.tag}</TaskTag>
          </TaskListLi>
        ))}
      </>
    )
  }

  render() {
    const {inputText, inputTag, taskList, activeTag} = this.state
    return (
      <BgContainer>
        <BgTask>
          <TaskForm onSubmit={this.onSubmitForm}>
            <TaskFormHeading>Create a task!</TaskFormHeading>
            <LabelInput>
              <Label htmlFor="inputText">Task</Label>
              <Input
                type="text"
                placeholder="Enter the task here"
                onChange={this.onChangeInput}
                value={inputText}
                id="inputText"
              />
            </LabelInput>
            <LabelInput>
              <Label htmlFor="selectTag">Tags</Label>
              <SelectInput
                onChange={this.onChangeTag}
                value={inputTag}
                id="selectTag"
              >
                {tagsList.map(eachTag => (
                  <OptionTag value={eachTag.optionId} key={eachTag.optionId}>
                    {eachTag.displayText}
                  </OptionTag>
                ))}
              </SelectInput>
            </LabelInput>
            <AddBtn type="submit">Add Task</AddBtn>
          </TaskForm>
        </BgTask>
        <BgAddTask>
          <TagsCardHeading>Tags</TagsCardHeading>
          <TagsListUl>
            {tagsList.map(each => {
              const isActive = activeTag === each.optionId
              return (
                <TagsListli key={each.optionId}>
                  <TagBtn
                    type="button"
                    value={each.optionId}
                    onClick={this.onClickActiveTag}
                    isActive={isActive}
                  >
                    {each.displayText}
                  </TagBtn>
                </TagsListli>
              )
            })}
          </TagsListUl>
          <Heading>Tasks</Heading>
          <TaskUl>
            {taskList.length === 0 ? (
              <NoTaskYet>
                <NoTaskP>No Tasks Added Yet</NoTaskP>
              </NoTaskYet>
            ) : (
              this.renderTaskCard()
            )}
          </TaskUl>
        </BgAddTask>
      </BgContainer>
    )
  }
}

export default Home
