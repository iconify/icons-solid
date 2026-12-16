import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d4gr4b-ew.css';
import '../../css/d/d-ig5rb5w.css';
import '../../css/h/hooc3vbcx.css';
import '../../css/m/mylmw0bop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d4gr4b-ew"/><path class="d-ig5rb5w wm-shine"/><path class="hooc3vbcx wm-k"/><path class="mylmw0bop wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:badge-plus"} {...others} />);
}

export default Component;
