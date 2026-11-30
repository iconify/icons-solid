import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sm-3l3bqg.css';
import '../../css/k/k27ftnbdp.css';
import '../../css/c/c6j_asbxv.css';
import '../../css/g/gr7d5sbmh.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGz03yge0S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sm-3l3bqg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k27ftnbdp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c6j_asbxv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gr7d5sbmh"/></g></mask><rect mask="url(#SVGz03yge0S)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tangent-filled"} {...others} />);
}

export default Component;
