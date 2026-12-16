import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k8md8659l.css';
import '../../css/c/c3wgojkty.css';
import '../../css/t/ttreygbsg.css';
import '../../css/v/vakh37eby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k8md8659l"/><path class="c3wgojkty wm-s"/><path class="ttreygbsg"/><path class="vakh37eby wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:clock-plus-duo"} {...others} />);
}

export default Component;
