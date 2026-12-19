import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kfc5jji9n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/csv5f_bok.css';
import '../../css/u/un-u2eqmf.css';
import '../../css/u/u4d8gmb1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="kfc5jji9n"/><g class="n52mgrb1s"><path class="csv5f_bok"/><path class="un-u2eqmf"/><path class="u4d8gmb1m"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-drive-twotone"} {...others} />);
}

export default Component;
