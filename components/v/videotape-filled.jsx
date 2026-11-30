import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/e0039vblj.css';
import '../../css/p/pxkrozrjm.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/s/smpm51b8t.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGY9ePMbSg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="e0039vblj"/><path class="pxkrozrjm"/><path class="myh6kbc8e"/><path class="smpm51b8t"/></mask><g mask="url(#SVGY9ePMbSg)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:videotape-filled"} {...others} />);
}

export default Component;
