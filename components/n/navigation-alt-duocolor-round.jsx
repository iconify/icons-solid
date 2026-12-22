import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ins3h4abi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 12l1.94 5.818c.39 1.174-.833 2.236-1.94 1.682l-1.211-.606a4 4 0 0 0-3.578 0L9 19.5c-1.107.554-2.33-.508-1.94-1.682l3.675-11.023c.405-1.216 2.125-1.216 2.53 0z");
}
</style><path class="ins3h4abi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-alt-duocolor-round"} {...others} />);
}

export default Component;
