import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rjhlbo_bh.css';
import '../../css/w/w9a0p-5xk.css';
import '../../css/k/kmoul-lhj.css';
import '../../css/n/na-g652hi.css';
import '../../css/q/qp5lrcbww.css';
import '../../css/n/noay-_-ha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rjhlbo_bh wm-k"/><path class="w9a0p-5xk wm-k"/><path class="kmoul-lhj wm-k"/><path class="na-g652hi wm-k"/><path class="qp5lrcbww wm-shine"/><path class="noay-_-ha wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:elephant"} {...others} />);
}

export default Component;
