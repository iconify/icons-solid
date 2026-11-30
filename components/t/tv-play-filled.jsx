import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i65na0bsk.css';
import '../../css/m/m991pvdqn.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/w/wneoubc6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMN6kfxsJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i65na0bsk"/></mask><g mask="url(#SVGMN6kfxsJ)"><path class="m991pvdqn"/><path class="j8_7_znbm"/></g><path class="wneoubc6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tv-play-filled"} {...others} />);
}

export default Component;
