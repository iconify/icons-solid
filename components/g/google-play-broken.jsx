import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pt80wpdns.css';
import '../../css/o/oouuoywxz.css';
import '../../css/d/dwos_jbqr.css';
import '../../css/u/u2pvfg-nm.css';
import '../../css/z/z480w0x1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pt80wpdns"/><path class="oouuoywxz"/><path class="dwos_jbqr"/><path class="u2pvfg-nm"/><path class="z480w0x1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-broken"} {...others} />);
}

export default Component;
