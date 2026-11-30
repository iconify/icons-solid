import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/r--gsygjv.css';
import '../../css/z/ziy85ibfo.css';
import '../../css/z/znetnlbmm.css';
import '../../css/q/qpuf-case.css';
import '../../css/j/jek48ub4z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGVvzr2c7E" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r--gsygjv"/></mask><mask id="SVGkxIwFdZd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ziy85ibfo"/></mask></defs><g mask="url(#SVGkxIwFdZd)"><g mask="url(#SVGVvzr2c7E)"><path class="znetnlbmm"/></g></g><g mask="url(#SVGkxIwFdZd)"><path class="qpuf-case"/></g><path class="jek48ub4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:timer-off"} {...others} />);
}

export default Component;
