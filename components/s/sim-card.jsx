import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f69a3najm.css';
import '../../css/v/vwwo72b4x.css';
import '../../css/y/y2h_mzbom.css';
import '../../css/c/crjpcrb1q.css';
import '../../css/i/impp89blt.css';
import '../../css/h/h_z_aac7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="f69a3najm wm-shadow"/><path class="vwwo72b4x"/><path class="y2h_mzbom"/><path class="crjpcrb1q"/><path class="impp89blt"/><path class="h_z_aac7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:sim-card"} {...others} />);
}

export default Component;
