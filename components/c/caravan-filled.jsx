import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mnfybebys.css';
import '../../css/a/a_40uobly.css';
import '../../css/r/rp_1_acvf.css';
import '../../css/x/xho_-tbqa.css';
import '../../css/u/utlx19kee.css';
import '../../css/f/fhb2uv54b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGvXKXTbbx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mnfybebys"/></mask><g mask="url(#SVGvXKXTbbx)"><path class="a_40uobly"/><path class="rp_1_acvf"/><path class="xho_-tbqa"/></g><path class="utlx19kee"/><path class="fhb2uv54b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:caravan-filled"} {...others} />);
}

export default Component;
