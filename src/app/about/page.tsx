'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { PageHero } from '@/components/layout/PageHero';
import styles from './about.module.css';
import { Faq } from './Faq';
import { TeamGrid } from '@/components/team/TeamGrid';
import { TeamMemberModal } from '@/components/team/TeamMemberModal';
import { Dropdown } from '@/components/ui/Dropdown';
import { TeamMember } from '@/types/events';
import { useOfficers } from '@/hooks/useOfficers';

export default function AboutPage() {
  const { boardHistory, currentBoard, loading, error } = useOfficers();
  const [selectedBoard, setSelectedBoard] = useState(currentBoard);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Update selectedBoard when currentBoard changes
  React.useEffect(() => {
    if (currentBoard && !selectedBoard) {
      setSelectedBoard(currentBoard);
    }
  }, [currentBoard, selectedBoard]);

  const dropdownOptions = boardHistory.map(board => ({
    value: `${board.semester}${board.year}`,
    label: board.displayName
  }));

  const handleBoardChange = (value: string) => {
    const board = boardHistory.find(board => `${board.semester}${board.year}` === value);
    if (board) {
      setSelectedBoard(board);
    }
  };

  const handleMemberClick = (member: TeamMember) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
  };

  return (
    <main id="main-content" tabIndex={-1} className="page-about min-h-screen w-full bg-bd-background">
      <PageHero title="Who we are" text="The Big Data and Analytics Association is a student organization at Ohio State. We help students learn data analytics through workshops, projects and events." />
      <Container>
        <dl className={styles.offers}>
          <div><dt>Workshops</dt><dd>Hands-on sessions with common data tools.</dd></div>
          <div><dt>Projects</dt><dd>Semester-long projects in four tracks.</dd></div>
          <div><dt>Networking</dt><dd>Tech talks and events with industry professionals.</dd></div>
          <div><dt>Career help</dt><dd>Resume reviews and professional headshots.</dd></div>
        </dl>
      </Container>

      <Container>
        <figure className={styles.award}>
          <div><Image src="/img/2026/award-team.jpg" alt="Six BDAA officers holding the 2026 Student Life Leadership Award and certificate" fill sizes="(max-width: 899px) 92vw, 640px" /></div>
          <figcaption>
            <h2>Outstanding Student Organization Program Award</h2>
            <p>Presented to BDAA by Ohio State’s Office of Student Life at the 2026 Leadership Awards.</p>
          </figcaption>
        </figure>
      </Container>

      <Faq />

      {/* Team Section */}
      <Section padding="lg" background="default">
        <Container>
          <div className="max-w-7xl mx-auto">
            {/* Section Header with Dropdown */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-4 md:mb-0">
                  Our Team
                </h2>
                <p className="text-black leading-relaxed mb-6 md:mb-0">
                  Select an officer to read more.
                </p>
              </div>
              
              {/* Year Selection Dropdown */}
              {selectedBoard && <div className="w-full md:w-48">
                <Dropdown
                  options={dropdownOptions}
                  value={`${selectedBoard.semester}${selectedBoard.year}`}
                  onChange={handleBoardChange}
                  placeholder="Select Year"
                />
              </div>}
            </div>

            {/* Team Grid */}
            {loading && <p role="status" className="text-black">Loading the team…</p>}
            {error && <p role="alert" className="text-black">The team list couldn’t load. Refresh the page to try again.</p>}
            {selectedBoard && <TeamGrid
              board={selectedBoard}
              onMemberClick={handleMemberClick}
            />}
          </div>
        </Container>
      </Section>

      {/* Team Member Modal */}
      <TeamMemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </main>
  );
}