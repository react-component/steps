import React from 'react';
import { createEvent, render, fireEvent } from '@testing-library/react';
import Steps from '../src';

describe('Steps', () => {
  describe('render', () => {
    const description = 'xx';

    const setSteps = (props) => (
      <Steps
        items={[
          {
            title: '已完成',
          },
          {
            title: '进行中',
          },
          {
            title: '待运行',
          },
          {
            title: '待运行',
          },
        ]}
        {...props}
      />
    );

    it('renders correctly', () => {
      const { container } = render(setSteps({}));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders without items', () => {
      expect(() => {
        render(setSteps({ items: undefined }));
      }).not.toThrow();
    });

    it('renders current correctly', () => {
      const { container } = render(setSteps({ current: 2 }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('keeps content with its key and reports the new position after a reorder', () => {
      const onChange = jest.fn();
      const address = { key: 0, title: 'Address', content: <input aria-label="Street" /> };
      const payment = { key: 'pay', title: 'Payment', content: <input aria-label="Card" /> };
      const { getByLabelText, getByText, rerender } = render(
        <Steps items={[address, payment]} onChange={onChange} />,
      );
      const street = getByLabelText('Street');
      fireEvent.change(street, { target: { value: 'Main' } });

      rerender(<Steps items={[payment, address]} onChange={onChange} />);
      expect(getByLabelText('Street')).toBe(street);
      expect((street as HTMLInputElement).value).toBe('Main');
      expect((getByLabelText('Card') as HTMLInputElement).value).toBe('');
      fireEvent.click(getByText('Address'));
      expect(onChange).toHaveBeenCalledWith(1);
    });

    it('keeps keyed content and updates the click index when the initial offset changes', () => {
      const onChange = jest.fn();
      const items = [
        { key: 'pay', title: 'Payment' },
        { key: 'address', title: 'Address', content: <input aria-label="Street" /> },
      ];
      const { getByLabelText, getByText, rerender } = render(
        <Steps items={items} onChange={onChange} />,
      );
      const street = getByLabelText('Street');

      rerender(<Steps items={items} initial={3} current={3} onChange={onChange} />);
      expect(getByLabelText('Street')).toBe(street);
      fireEvent.click(getByText('Address'));
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it('keeps keyed content separate from an unkeyed item at the same index', () => {
      const item = { title: 'Details', content: <input aria-label="Name" /> };
      const { getByLabelText, rerender } = render(<Steps items={[item]} />);
      const original = getByLabelText('Name');
      rerender(<Steps items={[{ ...item, key: 0 }]} />);
      expect(getByLabelText('Name')).not.toBe(original);
    });

    it('renders status correctly', () => {
      const { container } = render(setSteps({ current: 2, status: 'error' }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders vertical correctly', () => {
      const { container } = render(setSteps({ direction: 'vertical' }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders titlePlacement correctly', () => {
      const { container } = render(setSteps({ titlePlacement: 'vertical' }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders progressDot correctly', () => {
      const { container } = render(setSteps({ progressDot: true }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders progressDot function correctly', () => {
      const { container } = render(setSteps({ progressDot: () => <span>a</span> }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders stepIcon function correctly', () => {
      const { container } = render(setSteps({ stepIcon: () => <span>a</span> }));
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders step with description', () => {
      const { container } = render(
        <Steps
          items={[
            {
              title: '已完成',
              description,
            },
            {
              title: '进行中',
              description,
            },
            {
              title: '待运行',
              description,
            },
            {
              title: '待运行',
              description,
            },
          ]}
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders step with description and status', () => {
      const { container } = render(
        <Steps
          items={[
            {
              title: '已完成',
              description,
              status: 'wait',
            },
            {
              title: '进行中',
              description,
              status: 'wait',
            },
            {
              title: '待运行',
              description,
              status: 'process',
            },
            {
              title: '待运行',
              description,
              status: 'finish',
            },
          ]}
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('renders with falsy children', () => {
      const { container } = render(
        <Steps
          items={[
            {
              title: '已完成',
              description: 'xx',
              status: 'wait',
            },
            {
              title: '进行中',
              description: 'xx',
              status: 'wait',
              subTitle: '剩余 00:00:07',
            },
            undefined,
            {
              title: '待运行',
              description: 'xx',
              status: 'process',
            },
            // @ts-ignore
            false,
            {
              title: '待运行',
              description: 'xx',
              status: 'finish',
              disabled: true,
            },
            null,
          ]}
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  it('should render customIcon correctly', () => {
    const Icon = ({ type }) => <i className={`rcicon rcicon-${type}`} />;
    const { container } = render(
      <Steps
        current={1}
        items={[
          {
            title: '步骤1',
            icon: <Icon type="cloud" />,
          },
          {
            title: '步骤2',
            icon: 'apple',
          },
          {
            title: '步骤3',
            icon: 'github',
          },
        ]}
      />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('onChange', () => {
    const onChange = jest.fn();
    const { container } = render(
      <Steps
        onChange={onChange}
        items={[
          {
            title: '已完成',
          },
          {
            title: '进行中',
          },
          {
            title: '待运行',
          },
          {
            title: '待运行',
          },
        ]}
      />,
    );
    const items = container.querySelectorAll('.rc-steps-item');
    fireEvent.click(items[1]);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('items out of render function', () => {
    const items = [
      {
        title: '已完成',
      },
      {
        title: '进行中',
      },
    ];

    let current = 0;
    const onChange = (val) => {
      current = val;
    };
    const { container, rerender } = render(
      <Steps current={current} onChange={onChange} items={items} key={current} />,
    );

    const step = container.querySelectorAll('.rc-steps-item')[1];
    fireEvent.click(step);
    rerender(<Steps current={current} onChange={onChange} items={items} key={current} />);
    expect(container.querySelectorAll('.rc-steps-item')[1].classList).toContain(
      'rc-steps-item-process',
    );
  });

  it('onClick', () => {
    const onClick = jest.fn();
    const onChange = jest.fn();
    const { container } = render(
      <Steps
        onChange={onChange}
        items={[
          {
            title: '已完成',
            onClick,
          },
          {
            title: '进行中',
          },
          {
            title: '待运行',
          },
          {
            title: '待运行',
          },
        ]}
      />,
    );

    const btn = container.querySelectorAll('.rc-steps-item')[0];
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalled();
  });

  it('should not crash when item has onClick but Steps has no onChange', () => {
    const onItemClick = jest.fn();
    const { container } = render(
      <Steps
        items={[
          {
            title: 'Step 1',
            onClick: onItemClick,
          },
          {
            title: 'Step 2',
          },
        ]}
      />,
    );

    const btn = container.querySelectorAll('.rc-steps-item')[0];
    fireEvent.click(btn);
    expect(onItemClick).toHaveBeenCalledTimes(1);
  });

  it('disabled', () => {
    const onChange = jest.fn();
    const { container } = render(
      <Steps onChange={onChange} items={[{}, {}, { disabled: true }]} />,
    );

    const items = container.querySelectorAll('.rc-steps-item');
    fireEvent.click(items[2]);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('key board support', () => {
    const onChange = jest.fn();
    const onItemClick = jest.fn();
    const { container } = render(
      <Steps
        current={0}
        onChange={onChange}
        items={[
          {
            title: 'Finished',
            description: 'This is a description',
          },
          {
            title: 'Waiting',
            description: 'This is a description',
            onClick: onItemClick,
          },
        ]}
      />,
    );

    const button = container.querySelectorAll('[role="button"]')[1];
    const enterEvent = createEvent.keyDown(button, { key: 'Enter' });
    const spaceEvent = createEvent.keyDown(button, { key: ' ' });
    fireEvent(button, enterEvent);
    fireEvent(button, spaceEvent);

    expect(onChange).toHaveBeenNthCalledWith(1, 1);
    expect(onChange).toHaveBeenNthCalledWith(2, 1);
    expect(onItemClick).toHaveBeenCalledTimes(2);
    expect(enterEvent.defaultPrevented).toBe(true);
    expect(spaceEvent.defaultPrevented).toBe(true);
  });

  it.each(['Enter', ' '])('activates a step only once while holding %p', (key) => {
    const onChange = jest.fn();
    const onClick = jest.fn();
    const { getByRole } = render(
      <Steps items={[{ title: 'Start' }, { title: 'Next', onClick }]} onChange={onChange} />,
    );
    const step = getByRole('button', { name: 'Next' });
    fireEvent.keyDown(step, { key });
    const repeat = createEvent.keyDown(step, { key, repeat: true });
    fireEvent(step, repeat);

    expect(repeat.defaultPrevented).toBe(true);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should leave Enter/Space untouched when they bubble up from a nested input', () => {
    const onChange = jest.fn();
    const onItemClick = jest.fn();
    const { container } = render(
      <Steps
        current={0}
        onChange={onChange}
        items={[
          {
            title: 'Finished',
          },
          {
            title: 'Waiting',
            content: <input />,
            onClick: onItemClick,
          },
        ]}
      />,
    );

    const input = container.querySelector('input');
    const enterEvent = createEvent.keyDown(input, { key: 'Enter' });
    const spaceEvent = createEvent.keyDown(input, { key: ' ' });

    fireEvent(input, enterEvent);
    fireEvent(input, spaceEvent);

    expect(enterEvent.defaultPrevented).toBe(false);
    expect(spaceEvent.defaultPrevented).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    expect(onItemClick).not.toHaveBeenCalled();
  });

  it('itemRender', () => {
    const { container } = render(
      <Steps
        items={[
          {
            title: 'test',
          },
        ]}
        itemRender={(oriNode) => {
          return <div className="bamboo">{oriNode}</div>;
        }}
      />,
    );

    expect(container.querySelector('.bamboo')).toBeTruthy();
    expect(container.querySelectorAll('.bamboo')).toHaveLength(1);
    expect(container.querySelector('.rc-steps-item')).toBeTruthy();
  });

  it('itemWrapperRender', () => {
    const { container } = render(
      <Steps
        items={[
          {
            title: 'test',
          },
        ]}
        itemWrapperRender={(oriNode) => {
          return <div className="bamboo">{oriNode}</div>;
        }}
      />,
    );

    expect(container.querySelector('.bamboo')).toBeTruthy();
    expect(container.querySelectorAll('.bamboo')).toHaveLength(1);
    expect(container.querySelector('.rc-steps-item')).toBeTruthy();
    expect(container.querySelector('.rc-steps-item > .bamboo')).toBeTruthy();
  });

  it('iconRender', () => {
    const { container } = render(
      <Steps
        items={[
          {
            title: 'test',
          },
        ]}
        iconRender={(_, { components: { Icon } }) => {
          return <Icon className="bamboo">little</Icon>;
        }}
      />,
    );

    const iconEle = container.querySelector('.rc-steps-item-icon')!;
    expect(iconEle).toHaveClass('bamboo');
    expect(iconEle.textContent).toBe('little');
  });

  it('keeps button items out of form submission and disables them natively', () => {
    const onChange = jest.fn();
    const onSubmit = jest.fn((event) => event.preventDefault());
    const { getByRole } = render(
      <form onSubmit={onSubmit}>
        <Steps
          components={{ item: 'button' }}
          items={[{ title: 'First' }, { title: 'Next' }, { title: 'Locked', disabled: true }]}
          onChange={onChange}
        />
      </form>,
    );

    const next = getByRole('button', { name: 'Next' });
    const locked = getByRole('button', { name: 'Locked' });
    fireEvent.click(next);
    fireEvent.click(locked);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(1);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(locked).toBeDisabled();
  });

  it('components', () => {
    const { container } = render(
      <Steps
        components={{
          root: 'ol',
          item: 'li',
        }}
        items={[
          {
            title: 'test',
          },
        ]}
      />,
    );

    expect(container.firstChild).toMatchSnapshot();
  });
});
