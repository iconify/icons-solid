import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/z/z7hb50bgq.css';
import '../../css/k/k_9e21bpc.css';
import '../../css/r/ro602wbks.css';
import '../../css/p/pip6o0jix.css';
import '../../css/m/mytpkzbuv.css';
import '../../css/b/bv45j5bnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGr0XYobkv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_v3mer7v"/><path class="z7hb50bgq"/></mask><g mask="url(#SVGr0XYobkv)"><path class="k_9e21bpc"/><path class="ro602wbks"/></g><path class="pip6o0jix"/><path class="mytpkzbuv"/><path class="bv45j5bnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dice-filled"} {...others} />);
}

export default Component;
