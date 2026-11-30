import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pde863b4t.css';
import '../../css/d/dcv-yfbsh.css';
import '../../css/t/td9izue3p.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/q/qa1zkgv2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG5RE86cpy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pde863b4t"/></mask><g mask="url(#SVG5RE86cpy)"><path class="dcv-yfbsh"/></g><path class="td9izue3p"/><path class="z6lc7cbhb"/><path class="qa1zkgv2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-plus-filled"} {...others} />);
}

export default Component;
