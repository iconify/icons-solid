import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/figdlbb9k.css';
import '../../css/d/dfez7cc8e.css';
import '../../css/o/o8z9glbdm.css';
import '../../css/m/mt51nlbjf.css';
import '../../css/z/zvf-i9gfa.css';
import '../../css/y/yk6nfnbel.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="cuyn6tgcc"><path class="figdlbb9k"/><path class="dfez7cc8e"/><path class="o8z9glbdm"/><path class="mt51nlbjf"/><path class="zvf-i9gfa"/><path class="yk6nfnbel"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-bold"} {...others} />);
}

export default Component;
