import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/intphhvsi.css';
import '../../css/r/rmyjqc3im.css';
import '../../css/t/t2u6373mj.css';
import '../../css/e/ezwo_4kde.css';
import '../../css/w/wt0lzmb3r.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGw28pceKE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="intphhvsi"/></mask><mask id="SVGX1KHgjax" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rmyjqc3im"/></mask></defs><g mask="url(#SVGX1KHgjax)"><g mask="url(#SVGw28pceKE)"><path class="t2u6373mj"/></g></g><path class="ezwo_4kde"/><path class="wt0lzmb3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:watch"} {...others} />);
}

export default Component;
