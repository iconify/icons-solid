import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fzv7j1bwm.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/q/q6s1srbar.css';
import '../../css/k/kr-6cpbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fzv7j1bwm"/><path class="qr4ochb5c wm-s"/><path class="q6s1srbar"/><path class="kr-6cpbhb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:keyboard-off-duo"} {...others} />);
}

export default Component;
