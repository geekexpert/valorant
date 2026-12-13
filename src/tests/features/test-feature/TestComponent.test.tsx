// src/features/sample-feature/SampleComponent.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../../app/store';
import  {ValorantAgentComponent}  from '../../../features/valorant-feature/ValorantComponent';

test('increments count on button click', () => {
  render(
    <Provider store={store}>
      <ValorantAgentComponent />
    </Provider>
  );

  fireEvent.click(screen.getByText('Add Item'));
  expect(screen.getByText('Add an item:')).toBeDefined();
});