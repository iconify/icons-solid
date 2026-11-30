import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rm_x1ibzv.css';
import '../../css/y/yn5e7pb-a.css';
import '../../css/b/brndpsbgh.css';
import '../../css/e/etd814bol.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDTAY2cZz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rm_x1ibzv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yn5e7pb-a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="brndpsbgh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="etd814bol"/></g></mask><rect mask="url(#SVGDTAY2cZz)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hand-heart-filled"} {...others} />);
}

export default Component;
