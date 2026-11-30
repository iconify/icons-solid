import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo221wggs.css';
import '../../css/x/x158lgiri.css';
import '../../css/r/rupc0hv-a.css';
import '../../css/a/ax7dfccfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGA6SDgeuU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo221wggs"/></mask><g mask="url(#SVGA6SDgeuU)"><path class="x158lgiri"/><path class="rupc0hv-a"/></g><path class="ax7dfccfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:balloon-filled"} {...others} />);
}

export default Component;
