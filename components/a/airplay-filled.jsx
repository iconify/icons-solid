import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l0zc40bpz.css';
import '../../css/t/t7g1p7eke.css';
import '../../css/j/jncxi5hdb.css';
import '../../css/m/mptcd8b5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l0zc40bpz"/><path class="t7g1p7eke"/><path class="jncxi5hdb"/><path class="mptcd8b5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:airplay-filled"} {...others} />);
}

export default Component;
