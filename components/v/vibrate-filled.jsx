import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uutsf0bqv.css';
import '../../css/l/l06pu2pxr.css';
import '../../css/p/p4yjakl6l.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGz3aTPb7Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uutsf0bqv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l06pu2pxr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p4yjakl6l"/></g></mask><rect mask="url(#SVGz3aTPb7Z)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vibrate-filled"} {...others} />);
}

export default Component;
