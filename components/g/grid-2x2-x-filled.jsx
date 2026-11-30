import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/d/dm9erwber.css';
import '../../css/f/f1gkwmk7u.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGb1fSCbDa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l1f8f8wpk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dm9erwber"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f1gkwmk7u"/></g></mask><rect mask="url(#SVGb1fSCbDa)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-2x2-x-filled"} {...others} />);
}

export default Component;
