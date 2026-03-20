import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { Colors } from '@constants/colors';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const sizeStyles: Record<ButtonSize, object> = {
  sm: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12 },
  md: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 16 },
  lg: { paddingVertical: 18, paddingHorizontal: 32, borderRadius: 20 },
};

const sizeLabelStyles: Record<ButtonSize, object> = {
  sm: { fontSize: 13 },
  md: { fontSize: 15 },
  lg: { fontSize: 17 },
};

const variantStyles: Record<ButtonVariant, object> = {
  primary: { backgroundColor: Colors.lime },
  secondary: { backgroundColor: Colors.navy },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.lime,
  },
  ghost: { backgroundColor: 'transparent' },
};

const variantLabelStyles: Record<ButtonVariant, object> = {
  primary: { color: Colors.black },
  secondary: { color: Colors.white },
  outline: { color: Colors.lime },
  ghost: { color: Colors.lime },
};

export default function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
        sizeStyles[size],
        variantStyles[variant],
        fullWidth && { width: '100%' },
        isDisabled && { opacity: 0.5 },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={
            variant === 'primary' ? Colors.black : Colors.lime
          }
        />
      ) : (
        <>
          {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
          <Text
            style={[
              {
                fontFamily: 'Sora_700Bold',
                letterSpacing: 0.3,
              },
              sizeLabelStyles[size],
              variantLabelStyles[variant],
            ]}
          >
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
