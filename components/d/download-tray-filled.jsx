import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g_wxucd1k.css';
import '../../css/r/rxp3dn14x.css';
import '../../css/o/odgjt5bkq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGD9YjSLxi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g_wxucd1k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rxp3dn14x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="odgjt5bkq"/></g></mask><rect mask="url(#SVGD9YjSLxi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:download-tray-filled"} {...others} />);
}

export default Component;
