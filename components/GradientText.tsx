import React from 'react';
import { Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';

interface Props {
  children: string;
  style?: any;
}

const GradientText: React.FC<Props> = ({ children, style }) => {
  return (
    <MaskedView maskElement={<Text style={[style, styles.text]}>{children}</Text>}>
      <LinearGradient
        colors={['#F97316', '#EF4444', '#D946EF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}>
        <Text style={[style, styles.hidden]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
};

const styles = StyleSheet.create({
  text: {
    backgroundColor: 'transparent',
  },
  hidden: {
    opacity: 0,
  },
});

export default GradientText;
