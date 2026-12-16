import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a6j9uoxqo.css';
import '../../css/q/qohyjo83q.css';
import '../../css/f/fgmpy7beb.css';
import '../../css/j/j3utq_mil.css';
import '../../css/o/o0i-lhbvc.css';
import '../../css/d/d404tro0p.css';
import '../../css/o/oa9gownjg.css';
import '../../css/l/lsz3_acba.css';
import '../../css/n/nuinz1e2g.css';
import '../../css/q/qynx7gbed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a6j9uoxqo"/><path class="qohyjo83q"/><path class="fgmpy7beb"/><path class="j3utq_mil"/><path class="o0i-lhbvc wm-shine"/><path class="d404tro0p wm-k"/><path class="oa9gownjg wm-a"/><path class="lsz3_acba"/><path class="nuinz1e2g"/><path class="qynx7gbed wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-boy"} {...others} />);
}

export default Component;
