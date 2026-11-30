import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/quhao2g5b.css';
import '../../css/m/mfdcuccki.css';
import '../../css/z/zpwc4yfqg.css';
import '../../css/l/llzjik-it.css';
import '../../css/n/n0o7ixb_w.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGESwaAcKm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="quhao2g5b"/><path class="mfdcuccki"/><path class="zpwc4yfqg"/><path class="llzjik-it"/></mask><g mask="url(#SVGESwaAcKm)"><path class="n0o7ixb_w"/><path class="zict2q9lv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hd-filled"} {...others} />);
}

export default Component;
