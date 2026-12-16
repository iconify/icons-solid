import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wc6ogfb3n.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xq5q--snv.css';
import '../../css/v/vuenz7vex.css';
import '../../css/m/mgcpn2m7j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary wc6ogfb3n"/><g class="dt0cm9dhy primary"><path class="xq5q--snv"/><path class="vuenz7vex"/><path class="mgcpn2m7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:text-to-music-duo"} {...others} />);
}

export default Component;
