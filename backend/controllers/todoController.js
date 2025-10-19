// controllers/todoController.js
const todoController = {
  // Create new todo
  createTodo: async (req, res) => {
    try {
      const {
        title,
        description,
        status,
        priority,
        dueDate,
        category,
        tags
      } = req.body;

      // Mock todo creation
      const todo = {
        id: Date.now(),
        title,
        description,
        status: status || 'pending',
        priority: priority || 'medium',
        dueDate,
        category,
        tags: tags || [],
        createdAt: new Date().toISOString(),
        createdBy: req.user.id
      };

      res.status(201).json({
        success: true,
        message: 'Todo created successfully',
        data: todo
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to create todo',
        error: error.message
      });
    }
  },

  // Get all todos with advanced filtering
  getTodos: async (req, res) => {
    try {
      const {
        status,
        priority,
        category,
        tags,
        search,
        page = 1,
        limit = 10
      } = req.query;

      // Mock todos data
      let todos = [
        {
          id: 1,
          title: "Complete project documentation",
          description: "Write comprehensive docs for the todo API",
          status: "pending",
          priority: "high",
          dueDate: "2024-12-31",
          category: "Documentation",
          tags: ["important", "documentation"],
          createdAt: new Date().toISOString(),
          createdBy: req.user.id
        },
        {
          id: 2,
          title: "Fix authentication bug",
          description: "Resolve JWT token expiration issue",
          status: "completed",
          priority: "urgent",
          dueDate: "2024-01-20",
          category: "Development",
          tags: ["bug", "urgent"],
          createdAt: new Date().toISOString(),
          createdBy: req.user.id
        },
        {
          id: 3,
          title: "Design user interface",
          description: "Create UI mockups for the todo app",
          status: "in-progress",
          priority: "medium",
          dueDate: "2024-02-15",
          category: "Design",
          tags: ["design", "ui"],
          createdAt: new Date().toISOString(),
          createdBy: req.user.id
        },
        {
          id: 4,
          title: "Write unit tests",
          description: "Add test coverage for API endpoints",
          status: "pending",
          priority: "high",
          dueDate: "2024-03-01",
          category: "Development",
          tags: ["testing", "quality"],
          createdAt: new Date().toISOString(),
          createdBy: req.user.id
        },
        {
          id: 5,
          title: "Setup deployment pipeline",
          description: "Configure CI/CD for automatic deployments",
          status: "pending",
          priority: "low",
          dueDate: "2024-03-30",
          category: "DevOps",
          tags: ["deployment", "ci-cd"],
          createdAt: new Date().toISOString(),
          createdBy: req.user.id
        }
      ];

      // Apply filters
      if (priority) {
        todos = todos.filter(todo => todo.priority === priority);
      }

      if (status) {
        todos = todos.filter(todo => todo.status === status);
      }

      if (category) {
        todos = todos.filter(todo => todo.category === category);
      }

      if (tags) {
        const tagList = Array.isArray(tags) ? tags : [tags];
        todos = todos.filter(todo => 
          tagList.some(tag => todo.tags.includes(tag))
        );
      }

      if (search) {
        const searchLower = search.toLowerCase();
        todos = todos.filter(todo => 
          todo.title.toLowerCase().includes(searchLower) ||
          todo.description.toLowerCase().includes(searchLower)
        );
      }

      // Apply pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + parseInt(limit);
      const paginatedTodos = todos.slice(startIndex, endIndex);

      res.json({
        success: true,
        message: 'Todos retrieved successfully',
        data: paginatedTodos,
        pagination: {
          current: parseInt(page),
          totalPages: Math.ceil(todos.length / limit),
          totalTodos: todos.length,
          hasNext: endIndex < todos.length,
          hasPrev: page > 1
        }
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve todos',
        error: error.message
      });
    }
  },

  // Get todo by ID
  getTodoById: async (req, res) => {
    try {
      // Mock data
      const todo = {
        id: parseInt(req.params.id),
        title: "Sample Todo",
        description: "This is a sample todo item",
        status: "pending",
        priority: "medium",
        dueDate: "2024-12-31",
        category: "General",
        tags: ["sample"],
        createdAt: new Date().toISOString(),
        createdBy: req.user.id
      };

      res.json({
        success: true,
        message: 'Todo retrieved successfully',
        data: todo
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve todo',
        error: error.message
      });
    }
  },

  // Update todo
  updateTodo: async (req, res) => {
    try {
      const { title, description, status, priority, dueDate } = req.body;

      // Mock update
      const updatedTodo = {
        id: parseInt(req.params.id),
        title: title || "Updated Todo",
        description: description || "Updated description",
        status: status || "pending",
        priority: priority || "medium",
        dueDate: dueDate || "2024-12-31",
        updatedAt: new Date().toISOString(),
        createdBy: req.user.id
      };

      res.json({
        success: true,
        message: 'Todo updated successfully',
        data: updatedTodo
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to update todo',
        error: error.message
      });
    }
  },

  // Delete todo
  deleteTodo: async (req, res) => {
    try {
      res.json({
        success: true,
        message: 'Todo deleted successfully'
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete todo',
        error: error.message
      });
    }
  },

  // Add comment to todo
  addComment: async (req, res) => {
    try {
      const { text } = req.body;

      res.json({
        success: true,
        message: 'Comment added successfully',
        data: {
          id: Date.now(),
          text: text,
          user: {
            id: req.user.id,
            firstName: "John",
            lastName: "Doe"
          },
          createdAt: new Date().toISOString()
        }
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to add comment',
        error: error.message
      });
    }
  },

  // Assign user to todo
  assignUser: async (req, res) => {
    try {
      const { userId, role } = req.body;

      res.json({
        success: true,
        message: 'User assigned successfully',
        data: {
          todoId: req.params.id,
          assignedUser: userId,
          role: role || 'assignee',
          assignedAt: new Date().toISOString(),
          assignedBy: req.user.id
        }
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to assign user',
        error: error.message
      });
    }
  },

  // Get todo statistics
  getStats: async (req, res) => {
    try {
      // Mock stats
      const stats = {
        byStatus: [
          { _id: 'pending', count: 3 },
          { _id: 'in-progress', count: 1 },
          { _id: 'completed', count: 1 }
        ],
        byPriority: [
          { _id: 'high', count: 2 },
          { _id: 'urgent', count: 1 },
          { _id: 'medium', count: 1 },
          { _id: 'low', count: 1 }
        ],
        totalTodos: 5,
        overdueCount: 0
      };

      res.json({
        success: true,
        message: 'Statistics retrieved successfully',
        data: stats
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve statistics',
        error: error.message
      });
    }
  }
};

module.exports = todoController;