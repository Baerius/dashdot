import { Transient } from '@dash/common';
import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse } from '@fortawesome/free-solid-svg-icons';

const Container = styled.div`
  position: relative;
  display: flex;
  min-width: 0;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 25px;
  z-index: auto;

  transition: background-color 0.3s ease;
  align-items: center;
  justify-content: center;

  > div {
    overflow: hidden;
  }

  &:before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    border-radius: inherit;
    box-shadow: -13px -13px 35px 0px rgba(0, 0, 0, 0.15);
    z-index: -1;
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center;
  align-items: center;
  padding: 10px;
  gap: 10px
`;

const BookmarkEntry = styled.div<Transient<{ color: string }>>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  min-height: 80px;

  @media (max-width: 1130px) {
    width: 80px;
    height: 80px;
  }


  background-color: ${props => props.$color};
  border-radius: 10px;

  transform: scale(1);
  transition: background-color 0.5s ease, transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }

  svg {
    color: ${props => props.theme.colors.text};
  }
  img{
    width: 50px;
    height: 50px;
  }
`;

type BookmarkEntryItem = {
  url: string;
  color: string;
  iconUrl?: string;
};

type BookmarksEntriesProps = {
  data: BookmarkEntryItem[];
};

export const BookmarksEntries = motion(
  forwardRef<HTMLDivElement, BookmarksEntriesProps>((props, ref) => {

    return (
      <Container
        ref={ref}
      >
        <GridContainer>
          {props.data.map((app, idx) => {
            return (
              <a
                key={`${app.url}-${idx}`}
                href={app.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                <BookmarkEntry $color={app.color}>
                  <img src={app.iconUrl} alt="" />
                </BookmarkEntry>
              </a>
            );
          })}
        </GridContainer>
      </Container>
    );
  })
);
