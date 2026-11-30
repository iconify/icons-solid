import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/u/uqpp41f6w.css';
import '../../css/u/uxyzhxvwz.css';
import '../../css/r/r6zx28b8c.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG3570adCT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f2j4vdbep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h4ur6gb8c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p0rrbmbkl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sekj3oble"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uqpp41f6w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uxyzhxvwz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r6zx28b8c"/></g></mask><rect mask="url(#SVG3570adCT)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scan-text-filled"} {...others} />);
}

export default Component;
