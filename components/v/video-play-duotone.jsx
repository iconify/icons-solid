import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y64e86s9r.css';
import '../../css/c/ctrl_yvii.css';
import '../../css/g/gshymfblm.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/r/robf-f89f.css';
import '../../css/b/byhgvvepm.css';
import '../../css/e/ezs663b8k.css';
import '../../css/y/yupe-nbrm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y64e86s9r"/><path class="ctrl_yvii"/><path class="gshymfblm"/></g><path class="ub1f--b6c"/><path class="robf-f89f"/><path class="byhgvvepm"/><path class="ezs663b8k"/><path class="yupe-nbrm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-play-duotone"} {...others} />);
}

export default Component;
