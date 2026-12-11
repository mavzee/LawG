import { useMemo, useState } from 'react'

import {
  FolderOpen,
  Search,
  Layers3,
  FileSpreadsheet,
  FileText,
  UsersRound,
  School,
  Droplets,
  Flame,
  Scale,
  ArrowUpRight,
  X,
  SearchX,
  BookOpen,
  FileType,
} from 'lucide-react'

import './files.css'

// ==========================================
// FILE GROUPS
// ==========================================

const fileGroups = [
  {
    code: 'SMA',
    title: 'SMA Individual',
    description: 'Client intake, qualification, and case management.',
    icon: UsersRound,
    sheets: [
      {
        title: 'SMA SCRIPT',
        href: 'https://docs.google.com/document/d/1nvLElF-p7Wp04p5SWLwSCWR34c2tm-vl-J_L9LZhtm0/edit?tab=t.4xelktn28zub#heading=h.ozxk9m8s62e3',
      },
      {
        title: 'SMA Clients to Email - QUALIFIED',
        href: 'https://docs.google.com/spreadsheets/d/12G4Tbgi3eNNvTTIe7BeMJSZHHU_Q-xqY3L2tfUEgXzc/edit?gid=1364548#gid=1364548',
      },
      {
        title: 'SMA STATUS',
        href: 'https://docs.google.com/spreadsheets/d/149W_WMcTGFnNFrmYa32xZWzKDHk_TQfQ3CnT968TLvE/edit?gid=993147888#gid=993147888',
      },
      {
        title: 'SMA Clients - NOT QUALIFIED',
        href: 'https://docs.google.com/spreadsheets/d/1jalcuu_F_PsNQ1S65eplbB10qhTJgi0e4FuOyI6C9ms/edit?gid=1074539159#gid=1074539159',
      },
      {
        title: 'Copy of SMAA_Intake_Template',
        href: 'https://docs.google.com/spreadsheets/d/1S3cAxd8lkP_ngs2Z7I0t6wSfJgJWqgu-yrH2bc39cec/edit?gid=577588769#gid=577588769',
      },
      {
        title: 'LAWG - DAR',
        href: 'https://docs.google.com/spreadsheets/d/1p3eRVJQI3Oj2mxVlXyNfPMuOwlEWAid5CBOU9zumoBY/edit?gid=1662211285#gid=1662211285',
      },
      {
        title: 'SMA CALL LIST',
        href: 'https://docs.google.com/spreadsheets/d/1rbCYB9cWR2ccBoWrxf3nZaVoMGFDqOBF/edit?gid=2014751562#gid=2014751562',
      },
    ],
  },

  // ========================================
  // SMA SCHOOL DISTRICT
  // ========================================

  {
    code: 'SCHOOL',
    title: 'SMA School District',
    description: 'School district leads and outreach resources.',
    icon: School,
    sheets: [
      {
        title: 'LEADS FOR SCHOOL DISTRICT-SMA (OUTREACH)',
        href: 'https://docs.google.com/spreadsheets/d/1_XM46u-_D28zA9KgYhjXJz5S9iozvHYWXlB_16rq_HM/edit?usp=sharing',
      },
      {
        title: 'New Leads',
        href: 'https://docs.google.com/spreadsheets/d/19p57NPOUf9DL3H5OlyTt6hCdgZuWWqOgFa9repvqnHc/edit?usp=sharing',
      },
    ],
  },

  // ========================================
  // PFAS
  // ========================================

  {
    code: 'PFAS',
    title: 'PFAS',
    description: 'Water system claims, auditing, and tracking resources.',
    icon: Droplets,
    sheets: [
      {
        title: 'AFFF Auditing',
        href: 'https://docs.google.com/spreadsheets/d/1dAZiv17ZxY-tjhrk74J-3VevULjxy7ct2aA725JlqI8/edit?gid=1639236205#gid=1639236205',
      },
      {
        title: 'Signature Audit for CRM',
        href: 'https://docs.google.com/spreadsheets/d/1BdVnFAaPAMMptjKJNRyAixhAcv9tahrleuvti2u0rc0/edit?gid=0#gid=0',
      },
      {
        title: 'AFFF Tracker',
        href: 'https://docs.google.com/spreadsheets/d/1yRbhQXgV9DS_549SAUynJ6yvwm9up40YooDNoHnxXUw/edit?gid=0#gid=0',
      },
      {
        title: 'Euro Test Kit Tracker',
        href: 'https://docs.google.com/spreadsheets/d/1rBCqqrsaWpo-JopR1bhd-An6QymeZgBZQROD_C48GME/edit?gid=791876910#gid=791876910',
      },
      {
        title: 'PFAS STATUS UPDATE',
        href: 'https://docs.google.com/spreadsheets/d/1wBTG-s0AwE1W7S-sQXGO9niP2srC-iFGkC6FmtgGdPA/edit?gid=1851802937#gid=1851802937',
      },
    ],
  },

  // ========================================
  // TURNOUT GEARS
  // ========================================

  {
    code: 'TOG',
    title: 'Turnout Gears',
    description: 'Firefighter campaigns and department records.',
    icon: Flame,
    sheets: [
      {
        title: 'Target List of Fire Departments, rev 6-11-2026',
        href: 'https://docs.google.com/spreadsheets/d/17COLxq0RwxXNBG05iiarvwSc4NGL832vKK1R_9j5rUM/edit?gid=747409949#gid=747409949',
      },
      {
        title: 'Fire Fighter',
        href: 'https://docs.google.com/spreadsheets/d/1LqNr4D89JAE60W9T6JPHIRfp-vj7yWMxREUq0WOeSOM/edit?gid=0#gid=0',
      },
      {
        title: 'Firefighter Turnout Gear',
        href: 'https://docs.google.com/spreadsheets/d/1IKfOMA3qA9dsppin3vRAXMR6jYwtoxhfLRjoWbByDCc/edit?gid=0#gid=0',
      },
      {
        title: 'TOG Campaign Final List',
        href: 'https://docs.google.com/spreadsheets/d/1IKfOMA3qA9dsppin3vRAXMR6jYwtoxhfLRjoWbByDCc/edit?gid=0#gid=0',
      },
    ],
  },

  // ========================================
  // PACER FILINGS
  // ========================================

  {
    code: 'PACER',
    title: 'PACER Filings',
    description: 'MDL filing, service, and litigation tracking.',
    icon: Scale,
    sheets: [
      {
        title: 'MDL 3047 PI Filing & Service Tracker A.K.A SMA individual',
        href: 'https://docs.google.com/spreadsheets/d/1Dt-mQuLZ-a955Rvc8IinSRsI07XHCMFHP7k1Srxuifs/edit?gid=7#gid=7',
      },
      {
        title: 'MDL 3047 PI Filing & Service Tracker A.K.A SMA School District',
        href: 'https://docs.google.com/spreadsheets/d/1AudmG94lmW6NnjiEjFi51ZsiADpjgFuI/edit?gid=470224804#gid=470224804',
      },
      {
        title: 'MDL 2873 PWS Filing & Service Tracker',
        href: 'https://docs.google.com/spreadsheets/d/1RsH4F26NSfNzN5VVgASAJSgorxlrko6i4TTJcoHbHd0/edit?gid=5#gid=5',
      },
    ],
  },

  // ========================================
  // PACER GUIDING FILES - PDF
  // ========================================

  {
    code: 'PACER_GUIDE',
    title: 'PACER Guiding Files',
    description: 'Filing instructions, procedural guidelines, and reference documents.',
    icon: BookOpen,
    sheets: [
      {
        title: '00 Filing Guide - MDL 2873 Water Systems 10-20-2026_2--_WATER',
        href: `${import.meta.env.BASE_URL}pdfs/00 Filing Guide - MDL 2873 Water Systems 10-20-2026_2--_WATER.pdf`,
        type: 'pdf',
      },
      {
        title: '00 START HERE - MDL 3047 Individual Plaintiff Packet as of 10-26-2026 (1) - SMA',
        href: `${import.meta.env.BASE_URL}pdfs/00 START HERE - MDL 3047 Individual Plaintiff Packet as of 10-26-2026 (1) - SMA.pdf`,
        type: 'pdf',
      },
      {
        title: '00 FILING GUIDE - MDL 3047 School Districts 12-09-2026 (rev 12-10)_1',
        href: `${import.meta.env.BASE_URL}pdfs/00 FILING GUIDE - MDL 3047 School Districts 12-09-2026 (rev 12-10)_1.pdf`,
        type: 'pdf',
      },
      {
        title: 'MDL 3047 PFS Questionnaire - School or School District (12-10-2026)',
        href: `${import.meta.env.BASE_URL}pdfs/MDL 3047 PFS Questionnaire - School or School District (12-10-2026).pdf`,
        type: 'pdf',
      },
    ],
  },
]

// ==========================================
// CATEGORY FILTERS
// ==========================================

const filters = [
  {
    code: 'ALL',
    label: 'All Files',
    icon: Layers3,
  },
  {
    code: 'SMA',
    label: 'SMA Individual',
    icon: UsersRound,
  },
  {
    code: 'SCHOOL',
    label: 'School Districts',
    icon: School,
  },
  {
    code: 'PFAS',
    label: 'PFAS',
    icon: Droplets,
  },
  {
    code: 'TOG',
    label: 'Turnout Gears',
    icon: Flame,
  },
  {
    code: 'PACER',
    label: 'PACER Filings',
    icon: Scale,
  },
  {
    code: 'PACER_GUIDE',
    label: 'PACER Guiding Files',
    icon: BookOpen,
  },
]

// ==========================================
// FILE TYPE CONFIGURATION
// ==========================================

const FILE_TYPES = {
  document: {
    label: 'Google Docs',
    icon: FileText,
  },

  spreadsheet: {
    label: 'Google Sheets',
    icon: FileSpreadsheet,
  },

  pdf: {
    label: 'PDF Document',
    icon: FileType,
  },

  file: {
    label: 'Document',
    icon: FileText,
  },
}

// ==========================================
// TOTAL FILES
// ==========================================

const totalFiles = fileGroups.reduce(
  (total, group) => total + group.sheets.length,
  0
)

// ==========================================
// GET FILE TYPE
// ==========================================

function getFileType(file) {
  if (
    file.type &&
    Object.hasOwn(FILE_TYPES, file.type)
  ) {
    return file.type
  }

  const href = file.href.toLowerCase()

  if (/\.pdf(?:$|[?#])/.test(href)) {
    return 'pdf'
  }

  if (href.includes('/document/')) {
    return 'document'
  }

  if (href.includes('/spreadsheets/')) {
    return 'spreadsheet'
  }

  return 'file'
}

// ==========================================
// FILE LINK COMPONENT
// ==========================================

function FileLink({ file }) {
  const type = getFileType(file)

  const config = FILE_TYPES[type]

  const Icon = config.icon

  return (
    <a
      href={file.href}
      className={`sheet-link ${type}-link`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${file.title} in a new tab`}
    >
      <div className={`sheet-icon ${type}`}>
        <Icon
          size={20}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>

      <div className="sheet-info">
        <span className="sheet-name">
          {file.title}
        </span>

        <span className="sheet-type">
          {config.label}
        </span>
      </div>

      <ArrowUpRight
        className="sheet-arrow"
        size={17}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </a>
  )
}

// ==========================================
// FILE CARD COMPONENT
// ==========================================

function FileCard({ group }) {
  const Icon = group.icon

  const isGuide = group.code === 'PACER_GUIDE'

  return (
    <article
      className={`file-card ${
        isGuide ? 'pacer-guide-card' : ''
      }`}
    >
      {/* CARD HEADER */}

      <div className="file-card-header">
        <div className="file-card-icon">
          <Icon
            size={25}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <div className="file-card-heading">
          <h3>{group.title}</h3>

          <p>{group.description}</p>
        </div>

        <span className="file-count">
          {group.sheets.length}
        </span>
      </div>

      {/* FILE LINKS */}

      <div className="sheet-list">
        {group.sheets.map((sheet) => (
          <FileLink
            key={`${group.code}-${sheet.title}`}
            file={sheet}
          />
        ))}
      </div>

      {/* CARD FOOTER */}

      <div className="file-card-footer">
        {isGuide ? (
          <FileType
            size={14}
            aria-hidden="true"
          />
        ) : (
          <FolderOpen
            size={14}
            aria-hidden="true"
          />
        )}

        <span>
          {group.sheets.length}{' '}
          {isGuide
            ? group.sheets.length === 1
              ? 'PDF guide'
              : 'PDF guides'
            : group.sheets.length === 1
              ? 'resource'
              : 'resources'}{' '}
          available
        </span>
      </div>
    </article>
  )
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function FilesSection() {
  const [search, setSearch] = useState('')

  const [activeFilter, setActiveFilter] =
    useState('ALL')

  // ========================================
  // SEARCH AND FILTER LOGIC
  // ========================================

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase()

    return fileGroups
      .filter((group) => {
        return (
          activeFilter === 'ALL' ||
          group.code === activeFilter
        )
      })
      .map((group) => {
        const groupMatches = [
          group.title,
          group.code,
          group.description,
        ].some((value) =>
          value.toLowerCase().includes(query)
        )

        const sheets = group.sheets.filter(
          (sheet) => {
            const fileType = getFileType(sheet)

            const typeLabel =
              FILE_TYPES[fileType].label

            return (
              !query ||
              groupMatches ||
              sheet.title
                .toLowerCase()
                .includes(query) ||
              typeLabel
                .toLowerCase()
                .includes(query)
            )
          }
        )

        return {
          ...group,
          sheets,
        }
      })
      .filter(
        (group) => group.sheets.length > 0
      )
  }, [search, activeFilter])

  // ========================================
  // VISIBLE FILE COUNT
  // ========================================

  const visibleFiles = filteredGroups.reduce(
    (total, group) =>
      total + group.sheets.length,
    0
  )

  // ========================================
  // RESET FILTERS
  // ========================================

  const resetFilters = () => {
    setSearch('')
    setActiveFilter('ALL')
  }

  return (
    <section
      id="files"
      className="files-section"
      aria-labelledby="files-section-title"
    >
      <div className="files-shell">

        {/* SECTION HEADING */}

        <div className="files-heading">
          <div className="files-heading-icon">
            <FolderOpen
              size={32}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <p className="files-eyebrow">
            <span aria-hidden="true" />

            Internal Resource Center

            <span aria-hidden="true" />
          </p>

          <h2 id="files-section-title">
            File <span>Directory</span>
          </h2>

          <p className="files-intro">
            Access essential spreadsheets,
            documents, campaign resources,
            case trackers, and filing guides
            from one organized workspace.
          </p>
        </div>

        {/* SEARCH AND CATEGORY FILTERS */}

        <div className="files-toolbar">
          <div className="files-search-row">

            <div className="files-toolbar-title">
              <h3>Browse Resources</h3>

              <p>Find the files you need.</p>
            </div>

            <div className="files-search">
              <Search
                size={19}
                className="files-search-icon"
                aria-hidden="true"
              />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search files..."
                aria-label="Search files and categories"
              />

              {search && (
                <button
                  type="button"
                  className="files-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY BUTTONS */}

          <div
            className="files-filters"
            role="group"
            aria-label="File categories"
          >
            {filters.map((filter) => {
              const Icon = filter.icon

              return (
                <button
                  key={filter.code}
                  type="button"
                  className={`files-filter ${
                    activeFilter === filter.code
                      ? 'active'
                      : ''
                  }`}
                  onClick={() =>
                    setActiveFilter(filter.code)
                  }
                  aria-pressed={
                    activeFilter === filter.code
                  }
                >
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* RESULTS INFORMATION */}

        <div className="files-results">
          <p aria-live="polite">
            Showing{' '}
            <strong>{visibleFiles}</strong>
            {' '}of {totalFiles} resources
          </p>

          {(search || activeFilter !== 'ALL') && (
            <button
              type="button"
              className="files-reset"
              onClick={resetFilters}
            >
              <X size={14} />

              Reset filters
            </button>
          )}
        </div>

        {/* FILE CATEGORY CARDS */}

        {filteredGroups.length > 0 ? (
          <div className="files-grid">
            {filteredGroups.map((group) => (
              <FileCard
                key={group.code}
                group={group}
              />
            ))}
          </div>
        ) : (
          <div className="files-empty">

            <div className="files-empty-icon">
              <SearchX
                size={38}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <h3>No files found</h3>

            <p>
              Try another keyword or select
              a different category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              View All Files
            </button>

          </div>
        )}
      </div>
    </section>
  )
}