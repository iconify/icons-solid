import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qjavnub5p.css';
import '../../css/w/wj2bk6xwk.css';
import '../../css/m/m7983bbfr.css';
import '../../css/q/qjv88ob2e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGsVxS7brc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qjavnub5p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wj2bk6xwk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m7983bbfr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qjv88ob2e"/></g></mask><rect mask="url(#SVGsVxS7brc)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:line-height-filled"} {...others} />);
}

export default Component;
