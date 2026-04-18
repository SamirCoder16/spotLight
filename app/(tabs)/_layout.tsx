import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
import { COLORS } from "../../constants/theme";

type TabIconName = React.ComponentProps<typeof Ionicons>["name"];

const tabBars: { name: string; icon: TabIconName; special?: boolean }[] = [
  {
    name: "index",
    icon: "home",
  },
  {
    name: "bookmarks",
    icon: "bookmark",
  },
  {
    name: "create",
    icon: "add-circle",
    special: true,
  },
  {
    name: "notifications",
    icon: "heart",
  },
  {
    name: "profile",
    icon: "person",
  },
];

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.grey,
        tabBarStyle: {
          backgroundColor: "black",
          borderTopWidth: 0,
          position: "absolute",
          elevation: 0,
          height: 60,
          paddingBottom: 50,
          paddingTop: 10,
        },
      }}
    >
      {tabBars.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            tabBarIcon: ({ size, color, focused }) => (
              <View
                style={{
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name={tab.icon}
                  size={size}
                  color={tab.special ? COLORS.primary : color}
                />

                {/* UnderLine if focused */}
                {focused && (
                  <View
                    style={{
                      marginTop: 4,
                      height: 3,
                      width: focused ? 20 : 0,
                      borderRadius: 2,
                      backgroundColor: COLORS.primary,
                    }}
                  />
                )}
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
