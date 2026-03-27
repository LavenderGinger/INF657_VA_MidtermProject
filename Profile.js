import React from "react";
import { View, Text, Image, StyleSheet } from 'react-native';

const Profile = ({ name, image }) => (
    <View style={styles.profile}>
    <Image source={image} style={styles.image} />
    </View>
);

const styles = StyleSheet.create({
  profile: {
    alignItems: 'center',
    marginTop: 40,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 50,
    marginBottom: 0,
  },
});

export default Profile;