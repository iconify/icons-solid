import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k6v9l_olc.css';
import '../../css/i/ij4uxsvdj.css';
import '../../css/r/rp8nspn7l.css';
import '../../css/q/qju73ybld.css';
import '../../css/q/qckbedcva.css';
import '../../css/x/xsk9ovbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="k6v9l_olc wm-shadow"/><path class="ij4uxsvdj"/><path class="rp8nspn7l"/><path class="qju73ybld"/><path class="qckbedcva"/><path class="xsk9ovbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:sliders-horizontal"} {...others} />);
}

export default Component;
