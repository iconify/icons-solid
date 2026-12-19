import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/m/mkrqunjdb.css';
import '../../css/c/c1b2zfm9j.css';
import '../../css/e/ejg89inbh.css';
import '../../css/l/l6t0_bqdh.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="mkrqunjdb"/><path class="c1b2zfm9j"/><path class="ejg89inbh"/><path class="l6t0_bqdh"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-square-twotone"} {...others} />);
}

export default Component;
