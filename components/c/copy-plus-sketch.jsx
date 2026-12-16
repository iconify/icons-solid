import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dhsf_obcx.css';
import '../../css/n/nio0082ra.css';
import '../../css/q/qd-fhv83b.css';
import '../../css/o/o3p4ujbqb.css';
import '../../css/s/s9a8x6hux.css';
import '../../css/z/z1phm5v1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dhsf_obcx"/><path class="nio0082ra wm-a"/><path class="qd-fhv83b wm-s"/><path class="o3p4ujbqb wm-k"/><path class="s9a8x6hux wm-a"/><path class="wm-s z1phm5v1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:copy-plus-sketch"} {...others} />);
}

export default Component;
