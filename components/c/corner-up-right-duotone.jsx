import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0lpaqbrq.css';
import '../../css/m/mqjc4ibyc.css';
import '../../css/e/enkbw2bag.css';
import '../../css/x/xm9pk0bcv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e0lpaqbrq"/><path class="mqjc4ibyc"/><path class="enkbw2bag"/><path class="xm9pk0bcv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:corner-up-right-duotone"} {...others} />);
}

export default Component;
