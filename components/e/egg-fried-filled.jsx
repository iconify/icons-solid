import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bs3dxfiog.css';
import '../../css/m/m_lguggzs.css';
import '../../css/k/kqw93-bet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkkBeCdHl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bs3dxfiog"/></mask><g mask="url(#SVGkkBeCdHl)"><path class="m_lguggzs"/><path class="kqw93-bet"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:egg-fried-filled"} {...others} />);
}

export default Component;
