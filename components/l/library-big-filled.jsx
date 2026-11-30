import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qnztuxeru.css';
import '../../css/j/jm_4_8brz.css';
import '../../css/w/w9hmsn6yf.css';
import '../../css/h/hrxbniblu.css';
import '../../css/n/nm4is61gg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGsJ5qFcKW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qnztuxeru"/></mask><g mask="url(#SVGsJ5qFcKW)"><path class="jm_4_8brz"/><path class="w9hmsn6yf"/><path class="hrxbniblu"/><path class="nm4is61gg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:library-big-filled"} {...others} />);
}

export default Component;
