import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rbmf9aech.css';
import '../../css/u/ug1rgmb2k.css';
import '../../css/f/fa-yrb0ou.css';
import '../../css/b/bbeogfbcv.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrZLCKdlU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rbmf9aech"/><path class="ug1rgmb2k"/><path class="fa-yrb0ou"/><path class="bbeogfbcv"/></mask><g mask="url(#SVGrZLCKdlU)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:crosshair-filled"} {...others} />);
}

export default Component;
