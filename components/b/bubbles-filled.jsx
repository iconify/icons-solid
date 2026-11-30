import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sa487tbiu.css';
import '../../css/u/uafj7tu1q.css';
import '../../css/e/exm_9p2nq.css';
import '../../css/b/bug-40mhc.css';
import '../../css/w/wik5wxbvy.css';
import '../../css/i/i_k3dnd9r.css';
import '../../css/u/uwvb9ac4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwAHnJbFx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sa487tbiu"/></mask><g mask="url(#SVGwAHnJbFx)"><path class="uafj7tu1q"/><path class="exm_9p2nq"/><path class="bug-40mhc"/><path class="wik5wxbvy"/><path class="i_k3dnd9r"/><path class="uwvb9ac4j"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bubbles-filled"} {...others} />);
}

export default Component;
