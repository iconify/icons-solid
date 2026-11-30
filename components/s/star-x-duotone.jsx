import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x1ntfp0vq.css';
import '../../css/e/elx628l_h.css';
import '../../css/o/onbigxyax.css';
import '../../css/q/qbn9m0k8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x1ntfp0vq"/><path class="elx628l_h"/><path class="onbigxyax"/><path class="qbn9m0k8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:star-x-duotone"} {...others} />);
}

export default Component;
