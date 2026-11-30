import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/g/gsg506bod.css';
import '../../css/t/th9np_6ac.css';
import '../../css/p/p3mdr278n.css';
import '../../css/e/e83send_v.css';
import '../../css/k/kfu89acrg.css';
import '../../css/z/zv92sbb2c.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/c/ck0hoc4bb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGsEe6Ycua" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gsg506bod"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="th9np_6ac"/></g><path class="p3mdr278n"/><path class="e83send_v"/><path class="kfu89acrg"/><path class="zv92sbb2c"/><g mask="url(#SVGsEe6Ycua)"><path class="sxs-rfblv"/></g><path class="ck0hoc4bb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alarm-off-filled"} {...others} />);
}

export default Component;
