import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/d1y75dwxr.css';
import '../../css/w/w6dnm53_w.css';
import '../../css/h/hw_cz1bmb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGyvqFdeAH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d1y75dwxr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w6dnm53_w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hw_cz1bmb"/></g></mask><rect mask="url(#SVGyvqFdeAH)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-wall-up-filled"} {...others} />);
}

export default Component;
