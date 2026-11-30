import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jx-v16bsv.css';
import '../../css/n/n7n5facam.css';
import '../../css/s/srjde3olc.css';
import '../../css/i/ib97bsb5f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGGnLMPb8d" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jx-v16bsv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n7n5facam"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="srjde3olc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ib97bsb5f"/></g></mask><rect mask="url(#SVGGnLMPb8d)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:settings-2-filled"} {...others} />);
}

export default Component;
