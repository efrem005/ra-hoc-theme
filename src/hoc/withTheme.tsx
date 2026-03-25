import type { ComponentType, Ref } from 'react'
import { forwardRef } from 'react'
import type { ThemeType } from '../types'

interface WithThemeProps {
  theme: ThemeType
}

export function withTheme<P extends object>(
  WrappedComponent: ComponentType<P & WithThemeProps>
) {
  const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component'

  type Props = Omit<P, 'theme'> & WithThemeProps

  const WithThemeComponent = forwardRef<Ref<unknown>, Props>((props, ref) => {
    const { theme, ...restProps } = props as Props
    return <WrappedComponent theme={theme} {...(restProps as P)} ref={ref} />
  })

  WithThemeComponent.displayName = `WithTheme(${displayName})`

  return WithThemeComponent
}
