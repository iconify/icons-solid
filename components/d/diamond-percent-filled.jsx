import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pzagwsqpf.css';
import '../../css/w/w3ezei68t.css';
import '../../css/r/r9o2sqblk.css';
import '../../css/d/d1gbectgg.css';
import '../../css/t/t90sabc9r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGtwPFBEtS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pzagwsqpf"/><path class="w3ezei68t"/><path class="r9o2sqblk"/></mask><g mask="url(#SVGtwPFBEtS)"><path class="d1gbectgg"/><path class="t90sabc9r"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:diamond-percent-filled"} {...others} />);
}

export default Component;
