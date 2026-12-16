import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t6li2d4ws.css';
import '../../css/q/qp9dcs2hz.css';
import '../../css/s/soze7obxh.css';
import '../../css/p/pyyig30tp.css';
import '../../css/t/t6lstzaij.css';
import '../../css/v/vmjwh6bmh.css';
import '../../css/k/ke5wmubgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t6li2d4ws wm-k"/><path class="qp9dcs2hz wm-shadow"/><path class="soze7obxh wm-k"/><path class="pyyig30tp wm-k"/><path class="t6lstzaij wm-a"/><path class="vmjwh6bmh wm-a"/><path class="ke5wmubgs wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-monster-fluffy-engrave"} {...others} />);
}

export default Component;
