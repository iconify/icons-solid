import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/p/p3-ghccff.css';
import '../../css/u/u649he-6w.css';
import '../../css/c/cv7-avbhs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCqWqqdnP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_v7y5b8c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p3-ghccff"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u649he-6w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cv7-avbhs"/></g></mask><rect mask="url(#SVGCqWqqdnP)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-arrow-down-filled"} {...others} />);
}

export default Component;
