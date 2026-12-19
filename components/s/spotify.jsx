import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fivh5q5pw.css';
import '../../css/b/blhbfu2kz.css';
import '../../css/m/mdtx_cbtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="fivh5q5pw"/><path class="blhbfu2kz"/><path class="mdtx_cbtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:spotify"} {...others} />);
}

export default Component;
