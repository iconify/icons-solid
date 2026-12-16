import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmzdmrblv.css';
import '../../css/t/tvuastx4i.css';
import '../../css/n/nha_9bc7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmzdmrblv"/><path class="tvuastx4i wm-a"/><rect class="nha_9bc7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:boxing-glove"} {...others} />);
}

export default Component;
