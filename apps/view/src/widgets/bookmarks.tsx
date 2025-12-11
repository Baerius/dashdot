import { BookmarkEntry, Config } from '@dash/common';
import {
  faGrip,
} from '@fortawesome/free-solid-svg-icons';
import { FC } from 'react';
import { useTheme } from 'styled-components';
import {
  MultiChartContainer,
} from '../components/chart-container';
import { BookmarksContainer } from '../components/bookmarks-container';
import { BookmarksEntries } from '../components/bookmarks-entries';

export type BookmarksChartProps = {
  data: BookmarkEntry[];
};

export const BookmarksChart: FC<BookmarksChartProps> = ({ data }) => {

  return (
    <MultiChartContainer layout>
      <BookmarksEntries data={data} />
    </MultiChartContainer>
  );
};

type BookmarksWidgetProps = {
  config: Config;
};

export const BookmarksWidget: FC<BookmarksWidgetProps> = ({ config }) => {
  const theme = useTheme();


  return (
    <BookmarksContainer
      color={theme.colors.bookmarksPrimary}
      heading='Apps'
      icon={faGrip}
    >
      <BookmarksChart
        data={config.bookmarks_entries}
      />
    </BookmarksContainer>
  );
};
