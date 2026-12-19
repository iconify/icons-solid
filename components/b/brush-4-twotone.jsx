import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/lvb3yxbyc.css';
import '../../css/b/bt50dhe6b.css';
import '../../css/x/x_jwp_bge.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="jrx2_4b2i"/><g class="n52mgrb1s"><path class="lvb3yxbyc"/><path class="bt50dhe6b"/><path class="x_jwp_bge"/></g></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-4-twotone"} {...others} />);
}

export default Component;
