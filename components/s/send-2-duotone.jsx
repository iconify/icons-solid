import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u2x349sbm.css';
import '../../css/i/i6xyasbfm.css';
import '../../css/y/y46gribru.css';
import '../../css/u/uai9p01jt.css';
import '../../css/h/hqr-g2blu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u2x349sbm"/><path class="i6xyasbfm"/><path class="y46gribru"/></g><path class="uai9p01jt"/><path class="hqr-g2blu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-2-duotone"} {...others} />);
}

export default Component;
