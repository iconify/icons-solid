import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/so8_4j-kp.css';
import '../../css/w/wvlif3l1c.css';
import '../../css/w/wklxaj4ch.css';
import '../../css/w/w9jzcvbvd.css';
import '../../css/x/xgl8vx41b.css';
import '../../css/x/xmstnfiuz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGLuilvePO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="so8_4j-kp"/></mask><mask id="SVGjIgeBIWM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wvlif3l1c"/></mask><clipPath id="SVG17maZJcH" clipPathUnits="userSpaceOnUse"><path class="wklxaj4ch"/></clipPath></defs><g mask="url(#SVGjIgeBIWM)"><g mask="url(#SVGLuilvePO)"><path class="w9jzcvbvd"/></g></g><g mask="url(#SVGjIgeBIWM)"><g clip-path="url(#SVG17maZJcH)" mask="url(#SVGLuilvePO)"><path class="xgl8vx41b"/></g></g><path class="xmstnfiuz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:door-open"} {...others} />);
}

export default Component;
