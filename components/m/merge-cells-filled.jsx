import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pepajub9d.css';
import '../../css/z/zqitjmddi.css';
import '../../css/f/fivqup23l.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgtOq6p4h" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pepajub9d"/><path class="zqitjmddi"/><path class="fivqup23l"/><path class="q2x1e72xa"/></mask><g mask="url(#SVGgtOq6p4h)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:merge-cells-filled"} {...others} />);
}

export default Component;
