import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bcor9nb5n.css';
import '../../css/l/lovddiy0s.css';
import '../../css/u/uq9wtxb6w.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/i/iy0cyac9x.css';
import '../../css/t/thx-axcvv.css';
import '../../css/p/pb09u_b5h.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bcor9nb5n"/><path class="lovddiy0s"/><path class="uq9wtxb6w"/></g><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="iy0cyac9x"/><path class="thx-axcvv"/><path class="pb09u_b5h"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-2-duotone"} {...others} />);
}

export default Component;
