import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/dw34e6w_g.css';
import '../../css/i/ixryp_lmm.css';
import '../../css/t/tvler5mip.css';
import '../../css/i/i2s6j_snc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9G7bwbpI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dw34e6w_g"/></mask></defs><g mask="url(#SVG9G7bwbpI)"><path class="ixryp_lmm"/></g><path class="tvler5mip"/><path class="i2s6j_snc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:camcorder"} {...others} />);
}

export default Component;
