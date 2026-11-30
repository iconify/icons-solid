import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/paevp_n7j.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/e/eob2zbc5p.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/s/szf03gn7x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjyfzR83t" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="paevp_n7j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vslz5yb3q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eob2zbc5p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lb-aoir-c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="szf03gn7x"/></g></mask><rect mask="url(#SVGjyfzR83t)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-filter-plus-filled"} {...others} />);
}

export default Component;
