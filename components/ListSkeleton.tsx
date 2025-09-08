import { View } from 'react-native';
import { Skeleton } from '@/components/ui/skeleton';

export const ListSkeleton = () => {
  return (
    <View className="flex-row items-center gap-4 p-4">
      <Skeleton className="h-[100px] w-[50px] rounded-lg" />
      <View className="gap-4">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[200px]" />
      </View>
    </View>
  );
};
