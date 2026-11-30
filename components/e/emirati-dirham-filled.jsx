import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cspzidbrk.css';
import '../../css/y/y0hi-eamz.css';
import '../../css/t/tsv8_n09b.css';
import '../../css/f/f9725cbjj.css';
import '../../css/d/dvboerbkm.css';
import '../../css/j/je5qtm2zh.css';
import '../../css/m/mx_q8jbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGGy917cmi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cspzidbrk"/><path class="y0hi-eamz"/></mask><mask id="SVGTjE8Be9K" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tsv8_n09b"/></mask><g mask="url(#SVGGy917cmi)"><path class="f9725cbjj"/><path class="dvboerbkm"/></g><g mask="url(#SVGTjE8Be9K)"><path class="je5qtm2zh"/></g><g mask="url(#SVGTjE8Be9K)"><path class="mx_q8jbgy"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:emirati-dirham-filled"} {...others} />);
}

export default Component;
