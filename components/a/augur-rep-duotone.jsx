import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/p/pgiqjhbzh.css';
import '../../css/h/hp84pseen.css';
import '../../css/e/e-ycsdbhc.css';
import '../../css/c/cj258o18k.css';
import '../../css/y/yc2-ps33g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="pgiqjhbzh"/><path class="hp84pseen"/></g><path class="e-ycsdbhc"/><path class="cj258o18k"/><path class="yc2-ps33g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:augur-rep-duotone"} {...others} />);
}

export default Component;
