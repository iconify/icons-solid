import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mjojm_lhm.css';
import '../../css/r/r2lylrp2r.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';
import '../../css/z/zhgpsjb3p.css';
import '../../css/f/frrfec8pt.css';
import '../../css/i/idgx6ybzp.css';
import '../../css/m/msse450zb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mjojm_lhm"/><path class="r2lylrp2r"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/></g><path class="zhgpsjb3p"/><path class="frrfec8pt"/><path class="idgx6ybzp"/><path class="msse450zb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyleft-duotone"} {...others} />);
}

export default Component;
