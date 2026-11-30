import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/k/kzjenwi8x.css';
import '../../css/e/e5eb2xs2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lmmfbo2mt"/><path class="kzjenwi8x"/><path class="lmmfbo2mt"/><path class="e5eb2xs2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lock-keyhole-duotone"} {...others} />);
}

export default Component;
