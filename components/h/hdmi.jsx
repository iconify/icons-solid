import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.rarlyzbwn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7h7a2 2 0 0 1 2 2v1.697a1 1 0 0 1-.168.555l-3.535 5.303a1 1 0 0 1-.832.445h-8.93a1 1 0 0 1-.832-.445l-3.535-5.303A1 1 0 0 1 3 10.697V9a2 2 0 0 1 2-2zm-4 4h8");
}
</style><path class="rarlyzbwn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hdmi"} {...others} />);
}

export default Component;
