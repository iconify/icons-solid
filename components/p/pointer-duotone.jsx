import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fnpc2_bgk.css';
import '../../css/x/xtte1nk9s.css';
import '../../css/g/gagfwfb5f.css';
import '../../css/n/n44x6hbho.css';
import '../../css/s/slnrswbaj.css';
import '../../css/v/vmdhctsss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fnpc2_bgk"/><path class="xtte1nk9s"/><path class="gagfwfb5f"/><path class="n44x6hbho"/><path class="slnrswbaj"/><path class="vmdhctsss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pointer-duotone"} {...others} />);
}

export default Component;
