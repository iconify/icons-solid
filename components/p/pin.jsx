import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/pg74jf10y.css';
import '../../css/a/ayg5afb_v.css';
import '../../css/n/nkicegbgv.css';
import '../../css/c/codjr9b_q.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG8GaZKbBD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pg74jf10y"/></mask><mask id="SVGn39zdK6d" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ayg5afb_v"/></mask></defs><g mask="url(#SVGn39zdK6d)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG8GaZKbBD)"><path class="nkicegbgv"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="codjr9b_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:pin"} {...others} />);
}

export default Component;
