import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/edzw810le.css';
import '../../css/r/rwzzicc8d.css';
import '../../css/u/ud3j7wbaz.css';
import '../../css/w/wgwwhtb3j.css';
import '../../css/e/ejc7sbawl.css';
import '../../css/b/blwy-3b4b.css';
import '../../css/e/egu6_yb9r.css';
import '../../css/z/zc3tm3bbb.css';
import '../../css/m/myel7ec0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMfvMTbmV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="edzw810le"/></mask><g mask="url(#SVGMfvMTbmV)"><path class="rwzzicc8d"/><path class="ud3j7wbaz"/></g><path class="wgwwhtb3j"/><path class="ejc7sbawl"/><path class="blwy-3b4b"/><path class="egu6_yb9r"/><path class="zc3tm3bbb"/><path class="myel7ec0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pencil-sparkles-filled"} {...others} />);
}

export default Component;
