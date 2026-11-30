import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p1w4uvj5m.css';
import '../../css/m/mp38dnj7v.css';
import '../../css/o/oda85tbgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="p1w4uvj5m"/><path class="p1w4uvj5m"/><path class="mp38dnj7v"/><path class="oda85tbgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-x-inside-duotone"} {...others} />);
}

export default Component;
