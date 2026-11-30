import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kdhzq9elx.css';
import '../../css/w/wkmt2ih6e.css';
import '../../css/x/xyf3o9drf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kdhzq9elx"/><path class="kdhzq9elx"/><path class="wkmt2ih6e"/><path class="xyf3o9drf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-root-duotone"} {...others} />);
}

export default Component;
