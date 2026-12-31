import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.aaq7qyb0i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 11h7c.919 0 1.517.967 1.106 1.789l-.553 1.105A2 2 0 0 1 17.763 15H6.237a2 2 0 0 1-1.789-1.106l-.553-1.105A1.236 1.236 0 0 1 5 11zm-3 4v6m6-6v6m-9 0h12m-2-10V8.828a2 2 0 0 0-.586-1.414L13 5m-2-1a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="aaq7qyb0i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:lectern-round"} {...others} />);
}

export default Component;
