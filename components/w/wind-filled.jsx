import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uuy827u2a.css';
import '../../css/x/x_4pkxj1i.css';
import '../../css/g/ggs00rbhg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGGHGOfdCl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uuy827u2a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x_4pkxj1i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ggs00rbhg"/></g></mask><rect mask="url(#SVGGHGOfdCl)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wind-filled"} {...others} />);
}

export default Component;
