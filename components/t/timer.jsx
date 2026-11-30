import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ucs35nb3p.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/r--gsygjv.css';
import '../../css/z/znetnlbmm.css';
import '../../css/q/qpuf-case.css';
import '../../css/i/ia2ghgbyp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGTEOtoblZ" clipPathUnits="userSpaceOnUse"><path class="ucs35nb3p"/></clipPath><mask id="SVGVvzr2c7E" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r--gsygjv"/></mask></defs><g mask="url(#SVGVvzr2c7E)"><path class="znetnlbmm"/></g><path class="qpuf-case"/><g clip-path="url(#SVGTEOtoblZ)"><path class="ia2ghgbyp"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:timer"} {...others} />);
}

export default Component;
