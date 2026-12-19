import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/c/cfvyieblq.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/y/yps5ntezk.css';
import '../../css/o/oxqlt7vcg.css';
import '../../css/a/a8yrnkb-m.css';
import '../../css/q/qfacvlg_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="cfvyieblq"/></g><path class="ub1f--b6c"/><path class="yps5ntezk"/><path class="oxqlt7vcg"/><path class="a8yrnkb-m"/><path class="qfacvlg_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-duotone"} {...others} />);
}

export default Component;
