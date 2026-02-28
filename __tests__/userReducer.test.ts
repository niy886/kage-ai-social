import userReducer, { login, logout, updateKageStyle } from '../src/store/reducers/userReducer';

describe('userReducer', () => {
  const initialState = {
    id: null,
    username: '',
    email: '',
    isLoggedIn: false,
    kageConfig: {
      style: 'anime' as const,
      appearance: {
        hairStyle: 0,
        eyeShape: 0,
        skinTone: 0,
        clothingColor: 0,
      },
      interestTags: [],
      personality: {
        speechStyle: 'friendly' as const,
        energyLevel: 'normal' as const,
        socialStyle: 'balanced' as const,
      },
    },
    language: 'ja' as const,
  };

  test('should handle login', () => {
    const action = login({ id: '123', username: 'testuser', email: 'test@example.com' });
    const result = userReducer(initialState, action);
    
    expect(result.id).toBe('123');
    expect(result.username).toBe('testuser');
    expect(result.email).toBe('test@example.com');
    expect(result.isLoggedIn).toBe(true);
  });

  test('should handle logout', () => {
    const loggedInState = { ...initialState, id: '123', isLoggedIn: true };
    const action = logout();
    const result = userReducer(loggedInState, action);
    
    expect(result.id).toBeNull();
    expect(result.isLoggedIn).toBe(false);
  });

  test('should handle updateKageStyle', () => {
    const action = updateKageStyle('chibi');
    const result = userReducer(initialState, action);
    
    expect(result.kageConfig.style).toBe('chibi');
  });
});