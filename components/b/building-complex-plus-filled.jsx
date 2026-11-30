import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rcf_ctb9p.css';
import '../../css/j/jo7o0yb2n.css';
import '../../css/l/ltacvgnfc.css';
import '../../css/x/xxd2icbhi.css';
import '../../css/t/td9izue3p.css';
import '../../css/m/m1yae4p5x.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/n/n80t78z5x.css';
import '../../css/w/wu3yxgf2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1WoLYduI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rcf_ctb9p"/><path class="jo7o0yb2n"/><path class="ltacvgnfc"/></mask><g mask="url(#SVG1WoLYduI)"><path class="xxd2icbhi"/></g><path class="td9izue3p"/><path class="m1yae4p5x"/><path class="z6lc7cbhb"/><path class="n80t78z5x"/><path class="wu3yxgf2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:building-complex-plus-filled"} {...others} />);
}

export default Component;
