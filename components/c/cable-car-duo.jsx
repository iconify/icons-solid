import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tre0xab3z.css';
import '../../css/w/wvwug-bww.css';
import '../../css/d/d-xt1p3ra.css';
import '../../css/q/qasgbac5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tre0xab3z wm-a"/><path class="wm-a wvwug-bww"/><path class="d-xt1p3ra wm-k"/><path class="qasgbac5t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cable-car-duo"} {...others} />);
}

export default Component;
