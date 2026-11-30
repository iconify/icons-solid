import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dltb_yv7t.css';
import '../../css/y/y6904sb0w.css';
import '../../css/k/kxyw5nu0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwan1iecl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dltb_yv7t"/></mask><g mask="url(#SVGwan1iecl)"><path class="y6904sb0w"/><path class="kxyw5nu0c"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bean-filled"} {...others} />);
}

export default Component;
