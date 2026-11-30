import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/u/usqoo0biv.css';
import '../../css/x/x17sg2sil.css';
import '../../css/u/uik7l-bvt.css';
import '../../css/w/wneoubc6n.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7Xtz6b3i" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h2-2dgnfu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="usqoo0biv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x17sg2sil"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uik7l-bvt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wneoubc6n"/></g></mask><rect mask="url(#SVG7Xtz6b3i)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:balance-filled"} {...others} />);
}

export default Component;
