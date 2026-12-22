'use client'

import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Navbar } from '@/components/layout/Navbar';
import { PageHero } from '@/components/layout/PageHero';
import styles from './about.module.css';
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

  // Show loading state
  if (loading) {
    return (
      <main id="main-content" tabIndex={-1} className="page-about min-h-screen w-full w-full max-w-full overflow-hidden     bg-bd-background">
        <Navbar />
        <Section padding="lg" background="default">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">
                About BDAA
              </h1>
              <div className="text-lg text-black">Loading officer data...</div>
            </div>
          </Container>
        </Section>
      </main>
    );
  }

  // Show error state
  if (error) {
    return (
      <main id="main-content" tabIndex={-1} className="page-about min-h-screen w-full bg-bd-background">
        <Navbar />
        <Section padding="lg" background="default">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">
                About BDAA
              </h1>
              <div className="text-lg text-red-600">
                Error loading officer data: {error}
              </div>
            </div>
          </Container>
        </Section>
      </main>
    );
  }

  // Don't render if no selectedBoard yet
  if (!selectedBoard) {
    return null;
  }

  return (
    <main id="main-content" tabIndex={-1} className="page-about min-h-screen w-full bg-bd-background">
      <PageHero title="We’re BDAA" text="The Big Data and Analytics Association helps Ohio State students learn data by doing it, then helps them get where they want to go." />
      <Container>
        <dl className={styles.offers}>
          <div><dt>Workshops</dt><dd>Hands-on training with the tools people really use.</dd></div>
          <div><dt>Projects</dt><dd>A semester building something with real data.</dd></div>
          <div><dt>Networking</dt><dd>Tech talks and time with people in the industry.</dd></div>
          <div><dt>Career help</dt><dd>Resume reviews, headshots and people who’ve been there.</dd></div>
        </dl>
      </Container>

      {/* Team Section */}
      <Section padding="lg" background="default">
        <Container>
          <div className="max-w-7xl mx-auto">
            {/* Section Header with Dropdown */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-4 md:mb-0">
                  Meet the team
                </h2>
                <p className="text-black leading-relaxed mb-6 md:mb-0">
                  Click anyone to read more about them.
                </p>
              </div>
              
              {/* Year Selection Dropdown */}
              <div className="w-full md:w-48">
                <Dropdown
                  options={dropdownOptions}
                  value={`${selectedBoard.semester}${selectedBoard.year}`}
                  onChange={handleBoardChange}
                  placeholder="Select Year"
                />
              </div>
            </div>

            {/* Team Grid */}
            <TeamGrid 
              board={selectedBoard} 
              onMemberClick={handleMemberClick}
            />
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