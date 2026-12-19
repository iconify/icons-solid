import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/t/ty-qsq-rp.css';
import '../../css/w/wzeup6bsc.css';
import '../../css/j/jr4-s7bmh.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="ty-qsq-rp"/><path class="wzeup6bsc"/><path class="jr4-s7bmh"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path"} {...others} />);
}

export default Component;
