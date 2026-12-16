import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mr2jdebxc.css';
import '../../css/c/cu8n80gua.css';
import '../../css/e/ensif-rvc.css';
import '../../css/u/u-re1bb6m.css';
import '../../css/v/v0xd1wb8w.css';
import '../../css/p/pb1w3t1jv.css';
import '../../css/m/m3noybccw.css';
import '../../css/p/pu5_ji6dq.css';
import '../../css/q/qiqbiob3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mr2jdebxc wm-shadow"/><path class="cu8n80gua wm-s"/><path class="ensif-rvc wm-shadow"/><path class="u-re1bb6m"/><path class="v0xd1wb8w"/><path class="pb1w3t1jv"/><path class="m3noybccw wm-s"/><path class="pu5_ji6dq wm-s"/><path class="qiqbiob3k wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:image-play"} {...others} />);
}

export default Component;
