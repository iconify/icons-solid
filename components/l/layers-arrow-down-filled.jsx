import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xd3y3ybdj.css';
import '../../css/b/b24ug_bos.css';
import '../../css/w/wpvlxfbkw.css';
import '../../css/i/iw7g_6bnz.css';
import '../../css/m/mganqen1a.css';
import '../../css/k/kxnaenbff.css';
import '../../css/i/i56zllbud.css';
import '../../css/y/ypxy5bb3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGQcHZMNaP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xd3y3ybdj"/></mask><mask id="SVGReV1RkUW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="b24ug_bos"/></mask><g mask="url(#SVGQcHZMNaP)"><path class="wpvlxfbkw"/></g><g mask="url(#SVGReV1RkUW)"><path class="iw7g_6bnz"/></g><path class="mganqen1a"/><path class="kxnaenbff"/><path class="i56zllbud"/><path class="ypxy5bb3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-arrow-down-filled"} {...others} />);
}

export default Component;
