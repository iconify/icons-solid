import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/qcp0icbte.css';
import '../../css/x/xdzm2jbdy.css';
import '../../css/q/q227ybilf.css';
import '../../css/y/yg4r-8b9z.css';
import '../../css/n/n4okv_aro.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGjoKipdjX" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qcp0icbte"/></mask><mask id="SVGBfwQN0mv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xdzm2jbdy"/></mask><mask id="SVG7IqN4dPa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q227ybilf"/></mask></defs><g mask="url(#SVG7IqN4dPa)"><g mask="url(#SVGBfwQN0mv)"><g mask="url(#SVGjoKipdjX)"><path class="yg4r-8b9z"/></g></g></g><path class="n4okv_aro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:kettlebell"} {...others} />);
}

export default Component;
