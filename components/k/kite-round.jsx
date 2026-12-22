import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a5hmo3bve {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 13l-3.586 3.586a2 2 0 0 1-2.828 0l-6.172-6.172a1.64 1.64 0 0 1 .25-2.523l6.227-4.151a2 2 0 0 1 2.218 0l6.227 4.15a1.64 1.64 0 0 1 .25 2.524zm-5-9v13M4 9h16m-8 9c0 3 5 3 7 3");
}
</style><path class="a5hmo3bve"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:kite-round"} {...others} />);
}

export default Component;
