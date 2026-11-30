import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xabesga6b.css';
import '../../css/q/qbk4fgbwj.css';
import '../../css/c/cuevossgh.css';
import '../../css/q/qn2ye2yzn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGGlbDSbdJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xabesga6b"/></mask></defs><g mask="url(#SVGGlbDSbdJ)"><path class="qbk4fgbwj"/></g><path class="cuevossgh"/><path class="qn2ye2yzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:megaphone"} {...others} />);
}

export default Component;
