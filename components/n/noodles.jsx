import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/q_tf7mbmh.css';
import '../../css/m/mj_u4ibrs.css';
import '../../css/y/y4q5n469l.css';
import '../../css/w/wxi30hbbv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzRaxEewD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q_tf7mbmh"/></mask><mask id="SVGKa3nAcMv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mj_u4ibrs"/></mask></defs><g mask="url(#SVGKa3nAcMv)"><g mask="url(#SVGzRaxEewD)"><path class="y4q5n469l"/></g></g><path class="wxi30hbbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:noodles"} {...others} />);
}

export default Component;
