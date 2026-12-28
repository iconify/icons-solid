import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.j4qgdlbdh {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 5.5C14.4052 5.5 16.9108 4.6985 17.5 2.5C19.4981 3.6537 20 6.1452 20 8.5C20 10.8548 19.4981 13.3463 17.5 14.5C16.9108 12.3015 14.4052 11.5 12 11.5C9.5948 11.5 7.0892 12.3015 6.5 14.5C4.5019 13.3463 4 10.8548 4 8.5C4 6.1452 4.5019 3.6537 6.5 2.5C7.0892 4.6985 9.5948 5.5 12 5.5ZM12 1L12 5.5M12 11.5L12 23");
}
</style><path class="j4qgdlbdh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:axe-battle-sharp"} {...others} />);
}

export default Component;
