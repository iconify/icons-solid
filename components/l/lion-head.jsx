import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k51khmjah.css';
import '../../css/x/xjbv0y2_d.css';
import '../../css/w/wz9fm9b4o.css';
import '../../css/k/kyjrakseb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k51khmjah"/><circle class="xjbv0y2_d"/><path class="wm-a wz9fm9b4o"/><path class="kyjrakseb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lion-head"} {...others} />);
}

export default Component;
