import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pxckhl6mu.css';
import '../../css/m/mln6_4b4f.css';
import '../../css/b/b1y7ktbrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pxckhl6mu"/><path class="mln6_4b4f"/><path class="b1y7ktbrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-x"} {...others} />);
}

export default Component;
