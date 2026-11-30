import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/ms4l2cz3c.css';
import '../../css/h/hr6c827oc.css';
import '../../css/m/mp8niwsyl.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMCdtabpO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ms4l2cz3c"/><path class="hr6c827oc"/><path class="mp8niwsyl"/></mask><g mask="url(#SVGMCdtabpO)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:app-window-mac-filled"} {...others} />);
}

export default Component;
