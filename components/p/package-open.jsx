import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cx89x0llr.css';
import '../../css/w/w1yxckbnp.css';
import '../../css/o/oxrm_7b6y.css';
import '../../css/t/th1nlyyho.css';
import '../../css/l/lgevanjyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cx89x0llr"/><path class="w1yxckbnp wm-shine"/><path class="oxrm_7b6y wm-k"/><path class="th1nlyyho wm-a"/><path class="lgevanjyn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:package-open"} {...others} />);
}

export default Component;
