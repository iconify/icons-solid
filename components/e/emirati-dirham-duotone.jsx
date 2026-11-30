import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dvboerbkm.css';
import '../../css/j/je5qtm2zh.css';
import '../../css/m/mx_q8jbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dvboerbkm"/><path class="dvboerbkm"/><path class="je5qtm2zh"/><path class="mx_q8jbgy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:emirati-dirham-duotone"} {...others} />);
}

export default Component;
