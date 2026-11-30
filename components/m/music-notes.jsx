import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vu7zgc8gt.css';
import '../../css/p/pcklzm9pk.css';
import '../../css/y/yppf1sb7c.css';
import '../../css/r/rmha662jo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vu7zgc8gt"/><path class="pcklzm9pk"/><path class="yppf1sb7c"/><path class="rmha662jo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:music-notes"} {...others} />);
}

export default Component;
