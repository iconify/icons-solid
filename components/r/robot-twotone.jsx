import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l9aennl-z.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/d32arqb4x.css';
import '../../css/o/oq9cbsbyn.css';
import '../../css/h/hrto2bc7c.css';
import '../../css/b/b5bp7cb7q.css';
import '../../css/x/xkbldtb-o.css';
import '../../css/y/yv0x7k_cd.css';
import '../../css/l/lo63xfu2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l9aennl-z"/><g class="n52mgrb1s"><path class="d32arqb4x"/><path class="oq9cbsbyn"/><path class="hrto2bc7c"/><path class="b5bp7cb7q"/><path class="xkbldtb-o"/><path class="yv0x7k_cd"/><path class="lo63xfu2o"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:robot-twotone"} {...others} />);
}

export default Component;
