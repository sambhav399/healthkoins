'use client';

import Image from 'next/image';
import { UserStages } from '@healthkoins/config/UserStages';
import { Badge } from '@healthkoins/design/components/badge';
import { Button } from '@healthkoins/design/components/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@healthkoins/design/components/drawer';
import { Input } from '@healthkoins/design/components/input';
import { Label } from '@healthkoins/design/components/label';
import { Switch } from '@healthkoins/design/components/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@healthkoins/design/components/table';
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  FlameIcon,
  MinusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UserIcon
} from '@healthkoins/design/icons';
import {
  ImageAvatarLevel1,
  ImageAvatarLevel2,
  ImageAvatarLevel3,
  ImageAvatarLevel4,
  ImageAvatarLevel5,
  ImageAvatarLevel6,
  ImageAvatarLevel7,
  ImageAvatarLevel8,
  ImageAvatarLevel9,
  ImageAvatarLevel10,
  ImageAvatarLevel11,
  ImageAvatarLevel12,
  ImageAvatarLevel13,
  ImageAvatarLevel14,
  ImageAvatarLevel15,
  ImageAvatarLevel16,
  ImageAvatarLevel17,
  ImageAvatarLevel18,
  ImageAvatarLevel19,
  ImageAvatarLevel20,
  ImageBrandCoin,
  ImageGrass1,
  ImageGrass2,
  ImageMountains,
  ImageRank1,
  ImageRank2,
  ImageRank3,
  ImageRank4,
  ImageRank5
} from '@healthkoins/design/images';
import { cn } from '@healthkoins/design/lib/utils';
import {
  columnFilteringFeature,
  columnGroupingFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createGroupedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowExpandingFeature,
  rowSortingFeature,
  tableFeatures,
  useTable
} from '@tanstack/react-table';
import LEADERBOARD from '@/constants/LEADERBOARD';
import '@/styles/pages/rankings/RankingsTable.css';

type Type_LeaderboardEntry = (typeof LEADERBOARD.leaderboard)[number];

const features = tableFeatures({
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  columnGroupingFeature,
  groupedRowModel: createGroupedRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel()
});

const RANK_IMAGES = [
  ImageRank1,
  ImageRank2,
  ImageRank3,
  ImageRank4,
  ImageRank5
];

const LEVEL_AVATARS = [
  ImageAvatarLevel1,
  ImageAvatarLevel2,
  ImageAvatarLevel3,
  ImageAvatarLevel4,
  ImageAvatarLevel5,
  ImageAvatarLevel6,
  ImageAvatarLevel7,
  ImageAvatarLevel8,
  ImageAvatarLevel9,
  ImageAvatarLevel10,
  ImageAvatarLevel11,
  ImageAvatarLevel12,
  ImageAvatarLevel13,
  ImageAvatarLevel14,
  ImageAvatarLevel15,
  ImageAvatarLevel16,
  ImageAvatarLevel17,
  ImageAvatarLevel18,
  ImageAvatarLevel19,
  ImageAvatarLevel20
];

function LevelStage({ level }: { level: number }) {
  const stage = UserStages.find((item) => item.level === level);
  const avatar = LEVEL_AVATARS[level - 1];

  return (
    <div className="level-stage">
      {avatar ? (
        <Image
          src={avatar}
          alt={stage?.name ?? `Level ${level}`}
          className="stage-avatar"
          sizes="40px"
        />
      ) : null}
      <div className="stage-text">
        <span className="stage-name">{stage?.name ?? `Level ${level}`}</span>
        <span className="stage-level">Level {level}</span>
      </div>
    </div>
  );
}

const TREND_ORDER: Record<string, number> = {
  declining: 0,
  steady: 1,
  rising: 2
};

const TREND_BADGE = {
  rising: { label: 'Rising', Icon: TrendingUpIcon, variant: 'default' },
  steady: { label: 'Steady', Icon: MinusIcon, variant: 'secondary' },
  declining: {
    label: 'Declining',
    Icon: TrendingDownIcon,
    variant: 'destructive'
  }
} as const;

const helper = createColumnHelper<typeof features, Type_LeaderboardEntry>();

const columns = helper.columns([
  helper.accessor('rank', {
    header: 'Rank',
    cell: (info) => {
      const rank = info.getValue();
      const rankImage = RANK_IMAGES[rank - 1];
      return (
        <div className="rank-cell">
          {rankImage ? (
            <Image
              src={rankImage}
              alt=""
              aria-hidden={true}
              className="rank-image"
              sizes="40px"
            />
          ) : null}
          <span className={cn('rank-value', rankImage && 'top')}>{rank}</span>
        </div>
      );
    }
  }),
  helper.accessor('name', {
    header: 'Name',
    filterFn: 'includesString',
    enableSorting: false,
    cell: (info) => {
      const { avatar } = info.row.original;
      return (
        <div className="player">
          {avatar ? (
            <Image
              src={avatar}
              alt=""
              width={36}
              height={36}
              className="player-avatar"
            />
          ) : (
            <span className="player-avatar fallback">
              <UserIcon className="fallback-icon" aria-hidden={true} />
            </span>
          )}
          <span className="player-name">{info.getValue()}</span>
        </div>
      );
    }
  }),
  helper.accessor('level', {
    header: 'Level',
    cell: (info) => <LevelStage level={info.getValue()} />
  }),
  helper.accessor('streak', {
    header: 'Streak',
    cell: (info) => (
      <span className="streak-value">
        <FlameIcon className="streak-icon" aria-hidden={true} />
        {info.getValue()}
      </span>
    )
  }),
  helper.accessor('totalCoins', {
    header: 'Coins',
    cell: (info) => (
      <span className="coins-value">
        <Image
          src={ImageBrandCoin}
          alt=""
          aria-hidden={true}
          className="coins-icon"
          sizes="20px"
        />
        {info.getValue().toLocaleString()}
      </span>
    )
  }),
  helper.accessor('trend', {
    header: 'Trend',
    cell: (info) => {
      const trend = info.getValue();
      const badge = TREND_BADGE[trend as keyof typeof TREND_BADGE];
      if (!badge) {
        return trend;
      }
      return (
        <Badge variant={badge.variant} className={cn('trend-badge', trend)}>
          <badge.Icon data-icon="inline-start" aria-hidden={true} />
          {badge.label}
        </Badge>
      );
    },
    sortFn: (rowA, rowB, columnId) =>
      (TREND_ORDER[rowA.getValue<string>(columnId)] ?? 0) -
      (TREND_ORDER[rowB.getValue<string>(columnId)] ?? 0)
  })
]);

const data: Type_LeaderboardEntry[] = LEADERBOARD.leaderboard;

export default function RankingsTable() {
  const table = useTable({
    features,
    columns,
    data,
    groupedColumnMode: false,
    autoResetExpanded: false,
    sortDescFirst: false
  });
  const nameColumn = table.getColumn('name');
  const levelColumn = table.getColumn('level');
  const search = (nameColumn?.getFilterValue() as string | undefined) ?? '';
  const isGrouped = levelColumn?.getIsGrouped() ?? false;

  const rows = table.getRowModel().rows;
  const sortableColumns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanSort());
  return (
    <div id="rankings-table" className="rankings-table">
      <div className="table-hero">
        <Image
          src={ImageGrass1}
          alt=""
          aria-hidden={true}
          className="hero-grass grass-left"
          sizes="40vw"
        />
        <Image
          src={ImageGrass2}
          alt=""
          aria-hidden={true}
          className="hero-grass grass-right"
          sizes="40vw"
        />
        <Image
          src={ImageMountains}
          alt=""
          aria-hidden={true}
          className="hero-mountains"
          sizes="20vw"
        />
        <div className="hero-content">
          <h2 className="hero-title">Global Hall of Fame</h2>
          <p className="hero-description">
            {LEADERBOARD.totalParticipants} players competing for the top spot
          </p>
        </div>
        <ul className="hero-badges" aria-label="Top rank badges">
          {RANK_IMAGES.slice(0, 3).map((badge, index) => (
            <li key={badge.src}>
              <Image
                src={badge}
                alt={`Rank ${index + 1} badge`}
                className="badge-image"
                sizes="64px"
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="table-card">
        <div className="table-toolbar">
          <div className="toolbar-field">
            <Input
              type="search"
              icon={SearchIcon}
              placeholder="Search by name"
              aria-label="Search by name"
              value={search}
              onChange={(event) =>
                nameColumn?.setFilterValue(event.target.value)
              }
              className="toolbar-search"
            />
          </div>
          <div className="toolbar-actions">
            <Label className="toolbar-group">
              <Switch
                size="sm"
                checked={isGrouped}
                onCheckedChange={() => {
                  table.resetSorting();
                  levelColumn?.getToggleGroupingHandler()();
                }}
              />
              Group by level
            </Label>
            {isGrouped ? null : (
              <Drawer>
                <DrawerTrigger
                  render={
                    <Button variant="outline" className="toolbar-filter">
                      <SlidersHorizontalIcon
                        data-icon="inline-start"
                        aria-hidden={true}
                      />
                      Sort
                    </Button>
                  }
                />
                <DrawerContent id="rankings-sort" className="rankings-sort">
                  <DrawerHeader className="sort-header">
                    <DrawerTitle className="sort-title">Sort by</DrawerTitle>
                  </DrawerHeader>
                  <div className="sort-options">
                    {sortableColumns.map((column) => {
                      const sorted = column.getIsSorted();
                      return (
                        <Button
                          key={column.id}
                          variant={sorted ? 'secondary' : 'ghost'}
                          className="sort-option"
                          aria-pressed={sorted !== false}
                          onClick={column.getToggleSortingHandler()}
                        >
                          {String(column.columnDef.header)}
                          {sorted === 'asc' ? (
                            <ArrowUpIcon data-icon="inline-end" />
                          ) : sorted === 'desc' ? (
                            <ArrowDownIcon data-icon="inline-end" />
                          ) : (
                            <ArrowUpDownIcon data-icon="inline-end" />
                          )}
                        </Button>
                      );
                    })}
                  </div>
                  <DrawerFooter className="sort-footer">
                    <DrawerClose
                      render={
                        <Button
                          variant="outline"
                          onClick={() => table.resetSorting()}
                        >
                          Reset
                        </Button>
                      }
                    />
                    <DrawerClose render={<Button>Done</Button>} />
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            )}
          </div>
        </div>
        <Table className="table-data">
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={`cell-${header.column.id}`}
                    aria-sort={
                      header.column.getIsSorted() === 'asc'
                        ? 'ascending'
                        : header.column.getIsSorted() === 'desc'
                          ? 'descending'
                          : undefined
                    }
                  >
                    {header.isPlaceholder ? null : !isGrouped &&
                      header.column.getCanSort() ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="sort-button"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                        {header.column.getIsSorted() === 'asc' ? (
                          <ArrowUpIcon />
                        ) : header.column.getIsSorted() === 'desc' ? (
                          <ArrowDownIcon />
                        ) : (
                          <ArrowUpDownIcon />
                        )}
                      </Button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="cell-empty">
                  No players found
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) =>
                row.getIsGrouped() ? (
                  <TableRow key={row.id} className="row-group">
                    <TableCell colSpan={columns.length}>
                      <Button
                        variant="ghost"
                        className="group-toggle"
                        aria-expanded={row.getIsExpanded()}
                        onClick={row.getToggleExpandedHandler()}
                      >
                        {row.getIsExpanded() ? (
                          <ChevronDownIcon aria-hidden={true} />
                        ) : (
                          <ChevronRightIcon aria-hidden={true} />
                        )}
                        <LevelStage
                          level={Number(row.getGroupingValue('level'))}
                        />
                        <Badge variant="secondary" className="group-count">
                          {row.subRows.length}{' '}
                          {row.subRows.length === 1 ? 'player' : 'players'}
                        </Badge>
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow
                    key={row.id}
                    className={cn(
                      'row-player',
                      row.original.rank <= 5 && 'top'
                    )}
                  >
                    {row.getAllCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={`cell-${cell.column.id}`}
                      >
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                )
              )
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
