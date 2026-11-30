import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dwn_ddcvb.css';
import '../../css/v/vp2yc9bdx.css';
import '../../css/b/b-acoqboj.css';
import '../../css/c/csjc6bb-i.css';
import '../../css/y/y0i659bjt.css';
import '../../css/g/g-pndgz7k.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGsgR9pdlx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dwn_ddcvb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vp2yc9bdx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b-acoqboj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="csjc6bb-i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y0i659bjt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g-pndgz7k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/></g></mask><rect mask="url(#SVGsgR9pdlx)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-off-filled"} {...others} />);
}

export default Component;
