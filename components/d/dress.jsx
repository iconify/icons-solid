import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f0fnlzb0b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 3l-.865 4.327a2 2 0 0 0 .172 1.287L9 12l-4.029 7.252A1.177 1.177 0 0 0 6 21h12c.897 0 1.464-.964 1.029-1.748L15 12l1.693-3.386a2 2 0 0 0 .172-1.287L16 3m-7 9h6m1-9a4 4 0 1 1-8 0");
}
</style><path class="f0fnlzb0b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:dress"} {...others} />);
}

export default Component;
