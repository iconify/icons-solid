import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uqmsslcsd.css';
import '../../css/m/mh8aahb5u.css';
import '../../css/y/yc12vib0p.css';
import '../../css/d/d5xqittvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7pG5tNmv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uqmsslcsd"/></mask><g mask="url(#SVG7pG5tNmv)"><path class="mh8aahb5u"/><path class="yc12vib0p"/></g><path class="d5xqittvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beef-filled"} {...others} />);
}

export default Component;
