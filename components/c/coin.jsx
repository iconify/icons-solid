import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o255xovvm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.5 2C12.5376 2 15 6.4772 15 12C15 17.5228 12.5376 22 9.5 22C6.4624 22 4 17.5228 4 12C4 6.4772 6.4624 2 9.5 2ZM9.5 2H14.5C17.5376 2 20 6.4772 20 12C20 17.5228 17.5376 22 14.5 22H9.5");
}
</style><path class="o255xovvm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:coin"} {...others} />);
}

export default Component;
