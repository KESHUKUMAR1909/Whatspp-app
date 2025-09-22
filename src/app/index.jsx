import { Image, Text, View } from 'react-native'
import imagePath from '../constants/imagePath'

const index = () => {
  return (
    <View>
      <Text>index</Text>
      <Image source={imagePath.react_logo} />
    </View>
  )
}

export default index