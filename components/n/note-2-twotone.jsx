import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/l/l5jze0m1o.css';
import '../../css/f/f6_6dkbxn.css';
import '../../css/f/fw3rzor5u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="l5jze0m1o"/><path class="f6_6dkbxn"/><path class="fw3rzor5u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-twotone"} {...others} />);
}

export default Component;
