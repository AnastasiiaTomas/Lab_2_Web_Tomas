function Skills () {
  const skillsList = [
    "English: B1",
    "Devops: Docker, Kubernetes",
    "Database management systems: MySQL Server",
    "Administration of Windows Server 2020, linux ubuntu server",
    "Programming languages: C, C++, Python"
  ];

  return (
    <section>
      <h2>SKILLS</h2>
      <ul>
        {skillsList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;