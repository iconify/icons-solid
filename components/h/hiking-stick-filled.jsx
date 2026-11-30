import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/silqhpb5v.css';
import '../../css/t/t5n7a8b0j.css';
import '../../css/j/jg_mlt0xm.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGKNSidejU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="silqhpb5v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t5n7a8b0j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jg_mlt0xm"/></g></mask><rect mask="url(#SVGKNSidejU)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hiking-stick-filled"} {...others} />);
}

export default Component;
