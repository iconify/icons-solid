import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u_ifhxh0q.css';
import '../../css/m/m-ljvxy2x.css';
import '../../css/e/ek97b92by.css';
import '../../css/j/jihkmta3c.css';
import '../../css/q/qtr4db1jn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGp0ynydUy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u_ifhxh0q"/></mask><g mask="url(#SVGp0ynydUy)"><path class="m-ljvxy2x"/><path class="ek97b92by"/><path class="jihkmta3c"/></g><path class="qtr4db1jn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tube-lotion-filled"} {...others} />);
}

export default Component;
