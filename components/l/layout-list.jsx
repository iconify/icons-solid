import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jz32dpbdx.css';
import '../../css/d/dmcur_bwd.css';
import '../../css/r/rarpi3f0f.css';
import '../../css/j/jk6jsx5ql.css';
import '../../css/l/lf-xkdlih.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGWFhMm1lK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jz32dpbdx"/></mask><mask id="SVG3pDTmcHi" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dmcur_bwd"/></mask></defs><g mask="url(#SVG3pDTmcHi)"><g mask="url(#SVGWFhMm1lK)"><path class="rarpi3f0f"/></g></g><g mask="url(#SVG3pDTmcHi)"><path class="jk6jsx5ql"/></g><path class="lf-xkdlih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:layout-list"} {...others} />);
}

export default Component;
