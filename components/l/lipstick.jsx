import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/u7c4a0bzs.css';
import '../../css/d/dsu3plbjv.css';
import '../../css/q/qujtjccmm.css';
import '../../css/a/aqbh94pcr.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzs69MdzH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u7c4a0bzs"/></mask><mask id="SVGiT8cFd2b" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dsu3plbjv"/></mask></defs><g mask="url(#SVGiT8cFd2b)"><g mask="url(#SVGzs69MdzH)"><path class="qujtjccmm"/></g></g><path class="aqbh94pcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:lipstick"} {...others} />);
}

export default Component;
