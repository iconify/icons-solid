import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h47-n7bte.css';
import '../../css/r/reejfybdk.css';
import '../../css/f/fnne_ncvn.css';
import '../../css/c/c-w0gemde.css';
import '../../css/n/nwhk9_boy.css';
import '../../css/o/ox7w1mb8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="h47-n7bte wm-k"/><circle class="reejfybdk wm-k"/><circle class="fnne_ncvn wm-k"/><path class="c-w0gemde wm-a"/><path class="nwhk9_boy wm-k"/><rect class="ox7w1mb8b wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:vacuum"} {...others} />);
}

export default Component;
