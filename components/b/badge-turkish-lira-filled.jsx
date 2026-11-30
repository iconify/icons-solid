import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/apnwloane.css';
import '../../css/c/ct3lu0b0l.css';
import '../../css/g/gfoj1wu8q.css';
import '../../css/a/a6hi74w5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGIAzrkeqy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="apnwloane"/><path class="ct3lu0b0l"/></mask><g mask="url(#SVGIAzrkeqy)"><path class="gfoj1wu8q"/><path class="a6hi74w5p"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-turkish-lira-filled"} {...others} />);
}

export default Component;
