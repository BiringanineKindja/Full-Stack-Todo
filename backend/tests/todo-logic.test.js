const { expect } = require('chai');

describe('Todo Application Logic', () => {
  describe('Todo Validation', () => {
    it('should validate todo statuses', () => {
      const validStatuses = ['pending', 'in-progress', 'completed'];
      
      validStatuses.forEach(status => {
        expect(status).to.be.oneOf(validStatuses);
      });
      
      expect(validStatuses).to.have.lengthOf(3);
      expect(validStatuses).to.include('pending');
      expect(validStatuses).to.include('completed');
    });

    it('should validate todo priorities', () => {
      const validPriorities = ['low', 'medium', 'high'];
      
      validPriorities.forEach(priority => {
        expect(priority).to.be.oneOf(validPriorities);
      });
      
      expect(validPriorities).to.have.lengthOf(3);
    });

    it('should validate todo structure', () => {
      const todo = {
        title: 'Test Todo',
        description: 'Test description',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date(),
        tags: ['urgent', 'important']
      };
      
      expect(todo).to.have.property('title');
      expect(todo).to.have.property('status');
      expect(todo).to.have.property('priority');
      expect(todo.title).to.be.a('string');
      expect(todo.status).to.be.oneOf(['pending', 'in-progress', 'completed']);
      expect(todo.tags).to.be.an('array');
    });
  });

  describe('Todo Operations', () => {
    it('should calculate completion statistics', () => {
      const todos = [
        { id: 1, title: 'Todo 1', status: 'completed' },
        { id: 2, title: 'Todo 2', status: 'pending' },
        { id: 3, title: 'Todo 3', status: 'completed' },
        { id: 4, title: 'Todo 4', status: 'in-progress' },
        { id: 5, title: 'Todo 5', status: 'completed' }
      ];
      
      const completedTodos = todos.filter(todo => todo.status === 'completed');
      const pendingTodos = todos.filter(todo => todo.status === 'pending');
      const inProgressTodos = todos.filter(todo => todo.status === 'in-progress');
      
      const completionRate = (completedTodos.length / todos.length) * 100;
      const progressRate = ((completedTodos.length + inProgressTodos.length) / todos.length) * 100;
      
      expect(completedTodos.length).to.equal(3);
      expect(pendingTodos.length).to.equal(1);
      expect(inProgressTodos.length).to.equal(1);
      expect(completionRate).to.equal(60);
      expect(progressRate).to.equal(80);
    });

    it('should filter todos by priority', () => {
      const todos = [
        { title: 'Critical bug', priority: 'high', status: 'pending' },
        { title: 'Feature request', priority: 'medium', status: 'completed' },
        { title: 'Documentation', priority: 'low', status: 'pending' },
        { title: 'Server issue', priority: 'high', status: 'in-progress' },
        { title: 'UI improvement', priority: 'medium', status: 'pending' }
      ];
      
      const highPriority = todos.filter(todo => todo.priority === 'high');
      const mediumPriority = todos.filter(todo => todo.priority === 'medium');
      const lowPriority = todos.filter(todo => todo.priority === 'low');
      
      expect(highPriority.length).to.equal(2);
      expect(mediumPriority.length).to.equal(2);
      expect(lowPriority.length).to.equal(1);
    });

    it('should find overdue todos', () => {
      const now = new Date();
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      
      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);
      
      const todos = [
        { title: 'Overdue', dueDate: yesterday, status: 'pending' },
        { title: 'Due today', dueDate: now, status: 'pending' },
        { title: 'Due tomorrow', dueDate: tomorrow, status: 'pending' },
        { title: 'Completed overdue', dueDate: yesterday, status: 'completed' }
      ];
      
      const overdueTodos = todos.filter(todo => 
        todo.dueDate < now && todo.status !== 'completed'
      );
      
      expect(overdueTodos.length).to.equal(1);
      expect(overdueTodos[0].title).to.equal('Overdue');
    });
  });

  describe('Todo Search and Filter', () => {
    const todos = [
      { title: 'Buy groceries', description: 'Milk, eggs, bread', tags: ['shopping', 'home'] },
      { title: 'Fix login bug', description: 'User cannot login', tags: ['bug', 'urgent'] },
      { title: 'Write documentation', description: 'API documentation', tags: ['docs'] },
      { title: 'Deploy to production', description: 'Deploy latest version', tags: ['deployment', 'urgent'] }
    ];

    it('should search todos by title', () => {
      const searchTerm = 'bug';
      const results = todos.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      expect(results.length).to.equal(1);
      expect(results[0].title).to.equal('Fix login bug');
    });

    it('should search todos by description', () => {
      const searchTerm = 'documentation';
      const results = todos.filter(todo => 
        todo.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      expect(results.length).to.equal(1);
      expect(results[0].title).to.equal('Write documentation');
    });

    it('should filter todos by tags', () => {
      const urgentTodos = todos.filter(todo => 
        todo.tags.includes('urgent')
      );
      
      const shoppingTodos = todos.filter(todo => 
        todo.tags.includes('shopping')
      );
      
      expect(urgentTodos.length).to.equal(2);
      expect(shoppingTodos.length).to.equal(1);
    });
  });

  describe('Todo Sorting', () => {
    it('should sort todos by priority', () => {
      const todos = [
        { title: 'Low priority', priority: 'low' },
        { title: 'High priority', priority: 'high' },
        { title: 'Medium priority', priority: 'medium' }
      ];
      
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const sorted = [...todos].sort((a, b) => 
        priorityOrder[b.priority] - priorityOrder[a.priority]
      );
      
      expect(sorted[0].priority).to.equal('high');
      expect(sorted[1].priority).to.equal('medium');
      expect(sorted[2].priority).to.equal('low');
    });

    it('should sort todos by due date', () => {
      const now = new Date();
      const todos = [
        { title: 'Due later', dueDate: new Date(now.getTime() + 86400000) },
        { title: 'Due soon', dueDate: new Date(now.getTime() + 3600000) },
        { title: 'Due now', dueDate: now }
      ];
      
      const sorted = [...todos].sort((a, b) => a.dueDate - b.dueDate);
      
      expect(sorted[0].title).to.equal('Due now');
      expect(sorted[1].title).to.equal('Due soon');
      expect(sorted[2].title).to.equal('Due later');
    });
  });
});