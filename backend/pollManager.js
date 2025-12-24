class PollManager {
  constructor() {
    this.history = [];
    this.reset();
    this.students = {};
  }

  reset() {
    this.activePoll = null;
    this.answers = {}; 
    this.timer = null;
    this.timeLeft = 0;
  }

  saveToHistory(finalResults) {
    if (this.activePoll) {
      this.history.push({
        question: this.activePoll.question,
        options: this.activePoll.options,
        results: finalResults,
        time: new Date().toISOString(),
      });
    }
  }

  getHistory() {
    return this.history;
  }

  canCreatePoll() {
    if (!this.activePoll) return true;
    const totalStudents = Object.keys(this.students).length;
    const answered = Object.keys(this.answers).length;
    return answered >= totalStudents;
  }

  createPoll(poll, duration = 60) {
    this.activePoll = poll;
    this.answers = {};
    this.timeLeft = duration;
  }

  submitAnswer(socketId, option) {
    if (!this.activePoll) return false;
    if (this.answers[socketId]) return false;
    this.answers[socketId] = option;
    return true;
  }

  allAnswered() {
    return (
      Object.keys(this.students).length > 0 &&
      Object.keys(this.answers).length === Object.keys(this.students).length
    );
  }

  getResults() {
    const counts = {};
    if (!this.activePoll) return counts;

    this.activePoll.options.forEach((o) => (counts[o] = 0));
    Object.values(this.answers).forEach((ans) => {
      counts[ans] = (counts[ans] || 0) + 1;
    });

    return counts;
  }

  removeStudent(socketId) {
    delete this.students[socketId];
    delete this.answers[socketId];
  }
}

module.exports = new PollManager();
