import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vioq9lf0p.css';
import '../../css/t/toncukbto.css';
import '../../css/n/nga56bcll.css';
import '../../css/g/galed9w5l.css';
import '../../css/p/pdu0rvh0c.css';
import '../../css/q/q0r0fqems.css';
import '../../css/m/mh7we7pdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="vioq9lf0p"/><path class="toncukbto"/><path class="nga56bcll wm-shine"/><path class="galed9w5l wm-k"/><path class="pdu0rvh0c wm-a"/><path class="q0r0fqems"/><path class="mh7we7pdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cloud-sun"} {...others} />);
}

export default Component;
