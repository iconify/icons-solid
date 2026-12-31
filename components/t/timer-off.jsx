import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/r--gsygjv.css';
import '../../css/g/ghfcsdb-x.css';
import '../../css/z/znetnlbmm.css';
import '../../css/q/qpuf-case.css';
import '../../css/d/dktzdwn9u.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGVvzr2c7E" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r--gsygjv"/></mask><mask id="SVGDDJOfiPm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ghfcsdb-x"/></mask></defs><g mask="url(#SVGDDJOfiPm)"><g mask="url(#SVGVvzr2c7E)"><path class="znetnlbmm"/></g></g><g mask="url(#SVGDDJOfiPm)"><path class="qpuf-case"/></g><path class="dktzdwn9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:timer-off"} {...others} />);
}

export default Component;
