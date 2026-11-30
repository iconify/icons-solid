import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/a/aj-385e2w.css';
import '../../css/d/dmvc9olpz.css';
import '../../css/a/ael5gubah.css';
import '../../css/t/t2ap_tbwa.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGk40Twdie" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u0nj0mb2n"/><path class="aj-385e2w"/></mask><g mask="url(#SVGk40Twdie)"><path class="dmvc9olpz"/></g><path class="ael5gubah"/><path class="t2ap_tbwa"/><path class="l88jzu0nn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-up-2-filled"} {...others} />);
}

export default Component;
