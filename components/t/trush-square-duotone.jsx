import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/b/bnd2k1bpu.css';
import '../../css/y/y2g_9fhjf.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/t/tda3orkqm.css';
import '../../css/w/wbpx0qbbs.css';
import '../../css/k/kogtx_c3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="bnd2k1bpu"/><path class="y2g_9fhjf"/></g><path class="g7faa2bnd"/><path class="tda3orkqm"/><path class="wbpx0qbbs"/><path class="kogtx_c3p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trush-square-duotone"} {...others} />);
}

export default Component;
