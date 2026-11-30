export type Course = {
  slug: string
  title: string
  code?: string
  status: 'In progress' | 'Completed'
  why?: string
  // Camden's own reflection, one string per paragraph. Lightly edited for grammar only.
  reflection: string[]
}

// Add notes as the courses progress; keep unconfirmed course codes out of the public pages.
export const courses: Course[] = [
  {
    slug: 'database-systems',
    title: 'Database Systems',
    code: 'CS 6400',
    status: 'Completed',
    why: "I took Database Systems because I noticed how important high-quality database systems are in the world of AI. If you put in the work to make sure your data is organized, easy to access, and easy to understand, building AI on top of it to help with all kinds of requests becomes much easier.",
    reflection: [
      "This class walks you through how to take a real-world scenario and turn it into a working database system. This year, it was a system for a dog shelter. A three-phase project took us from information flow diagrams and enhanced entity-relationship (EER) diagrams, to abstract code with SQL, to a fully working system and website. Seeing the whole process from start to finish gave me a holistic understanding of it, which I'm grateful for. It's another piece in my arsenal as a developer.",
      "Interestingly enough, one of the most valuable parts of the whole process for me was getting more experience working in a group with other developers. I vastly improved my version control practices, and I focused on writing code that all my teammates could read and understand. The group communication and task distribution made me a better developer myself. My group was smart and had a great range of experience that I learned from.",
      "I work with data models a lot at my job, and I'm using what I learned in this class to better understand and improve the existing data models. I'd say my biggest focus is making sure the relationships between the data are intentional and used properly. I'm also focusing on only bringing in the data I need for operations.",
      "After taking this class, I think I took it for the right reason, and I got what I wanted out of it. I still believe designing a good data model is a significant part of the AI engineering process. The exams were difficult but fair, and I learned a lot from preparing for and taking them. The project was an amazing learning experience. What surprised me most was how formalized the data modeling process is. It feels like there are rules for everything, and just by following them, you can create a pretty robust data model. I used to think it was a much more intuitive process.",
    ],
  },
  {
    slug: 'financial-modeling',
    title: 'Financial Modeling',
    code: 'MGT 8813',
    status: 'In progress',
    why: "I'm taking Financial Modeling because I want to understand businesses better. I want to know how valuations work and what the numbers behind a business actually mean. I think it'll help me think about businesses more clearly.",
    reflection: [],
  },
]

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug)
}
