import { withTheme } from '../hoc/withTheme'
import ThemedButtonBase from './ThemedButtonBase'

export default withTheme(ThemedButtonBase)

// компонент обвертка HOC для ThemedButtonBase
// withTheme(ThemedButtonBase) - возвращает новый компонент