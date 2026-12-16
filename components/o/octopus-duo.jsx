import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l18oc-bbt.css';
import '../../css/k/kovilfgma.css';
import '../../css/f/fjd5_lbpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l18oc-bbt wm-k"/><path class="kovilfgma wm-k"/><path class="fjd5_lbpf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:octopus-duo"} {...others} />);
}

export default Component;
