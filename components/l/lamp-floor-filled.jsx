import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/og5_9h0jm.css';
import '../../css/u/unkbp9bdu.css';
import '../../css/k/kj-obfgou.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMkZdabsG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="og5_9h0jm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="unkbp9bdu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kj-obfgou"/></g></mask><rect mask="url(#SVGMkZdabsG)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lamp-floor-filled"} {...others} />);
}

export default Component;
