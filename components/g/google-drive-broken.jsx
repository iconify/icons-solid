import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dyfqpr-vw.css';
import '../../css/p/p0xz1lbuq.css';
import '../../css/u/un-u2eqmf.css';
import '../../css/u/u4d8gmb1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dyfqpr-vw"/><path class="p0xz1lbuq"/><path class="un-u2eqmf"/><path class="u4d8gmb1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-drive-broken"} {...others} />);
}

export default Component;
