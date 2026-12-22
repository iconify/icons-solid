import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.v8ujwqjox {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20.944A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.944-4M16 16l4 4m0-4l-4 4");
}
</style><path class="v8ujwqjox"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chat-circle-close-corner-round"} {...others} />);
}

export default Component;
