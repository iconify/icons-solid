import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/su9tq0lvv.css';
import '../../css/a/auq8srozw.css';
import '../../css/s/s8p81xbyd.css';
import '../../css/d/dhy5bs5ug.css';
import '../../css/p/pt3-op2zr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrJVSTb3T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="su9tq0lvv"/></mask><g mask="url(#SVGrJVSTb3T)"><path class="auq8srozw"/><path class="s8p81xbyd"/></g><path class="dhy5bs5ug"/><path class="pt3-op2zr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ham-filled"} {...others} />);
}

export default Component;
