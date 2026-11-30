import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k76cjpbtu.css';
import '../../css/q/qfy11fb8i.css';
import '../../css/r/ry9s76b0k.css';
import '../../css/b/bgcko2khp.css';
import '../../css/x/xggh17bsg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGV2lxbbxU" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k76cjpbtu"/></mask></defs><g mask="url(#SVGV2lxbbxU)"><path class="qfy11fb8i"/></g><path class="ry9s76b0k"/><path class="bgcko2khp"/><path class="xggh17bsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:book-open"} {...others} />);
}

export default Component;
