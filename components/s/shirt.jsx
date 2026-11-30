import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/h_4hevo6q.css';
import '../../css/p/pvw3b2bkj.css';
import '../../css/a/azt58rbep.css';
import '../../css/h/h_w4x4brm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9yFq1dRI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="h_4hevo6q"/></mask><clipPath id="SVGiOHi9bxE" clipPathUnits="userSpaceOnUse"><path class="pvw3b2bkj"/></clipPath></defs><g mask="url(#SVG9yFq1dRI)" transform="translate(-.664 -.664)scale(1.083)"><path class="azt58rbep"/></g><g mask="url(#SVG9yFq1dRI)" transform="translate(-.664 -.664)scale(1.083)"><g clip-path="url(#SVGiOHi9bxE)"><path class="h_w4x4brm"/></g></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:shirt"} {...others} />);
}

export default Component;
