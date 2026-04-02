export class Exam {
  constructor(answer, weight) {
    this.answer = answer;
    this.weight = weight;

    this.exams = [];
  }

  add(exam) {
    this.exams.push(exam);
  }

  grade(exam) {
    let total = 0;

    for (let key in this.answer.values) {
      if (exam.values[key] === this.answer.values[key]) {
        total += this.weight[key];
      }
    }

    return total;
  }

  avg() {
    let sum = 0;

    for (let ex of this.exams) {
      sum += this.grade(ex);
    }

    return this.exams.length === 0 ? 0 : sum / this.exams.length;
  }

  min() {
    const grades = this.exams.map(ex => this.grade(ex));
    const min = Math.min(...grades);

    return grades.filter(g => g === min);
  }

  max() {
    const grades = this.exams.map(ex => this.grade(ex));
    const max = Math.max(...grades);

    return grades.filter(g => g === max);
  }

  lt(limit) {
    return this.exams
      .map(ex => this.grade(ex))
      .filter(g => g < limit);
  }

  gt(limit) {
    return this.exams
      .map(ex => this.grade(ex))
      .filter(g => g > limit);
  }
}

