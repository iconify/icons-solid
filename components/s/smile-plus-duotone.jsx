import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkr9x99rd.css';
import '../../css/x/xrqdyybzr.css';
import '../../css/l/l0qc2pb3c.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/x/xdyt4kb2n.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/g/gn82babsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nkr9x99rd"/><path class="xrqdyybzr"/><path class="l0qc2pb3c"/><path class="lb-aoir-c"/><path class="xdyt4kb2n"/><path class="p8wmj2bct"/><path class="gn82babsb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:smile-plus-duotone"} {...others} />);
}

export default Component;
