import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fdnthbcxt.css';
import '../../css/d/die4xubhn.css';
import '../../css/u/uh5djk7ej.css';
import '../../css/a/aljwrpbkc.css';
import '../../css/p/pfaqvkwgv.css';
import '../../css/t/tns1-ur3v.css';
import '../../css/j/jyvpxvbqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGdT5QNblG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fdnthbcxt"/><path class="die4xubhn"/></mask><mask id="SVGwyZkEcaT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uh5djk7ej"/></mask><g mask="url(#SVGdT5QNblG)"><path class="aljwrpbkc"/></g><g mask="url(#SVGwyZkEcaT)"><path class="pfaqvkwgv"/></g><g mask="url(#SVGwyZkEcaT)"><path class="tns1-ur3v"/></g><path class="jyvpxvbqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-down-right-enter-filled"} {...others} />);
}

export default Component;
