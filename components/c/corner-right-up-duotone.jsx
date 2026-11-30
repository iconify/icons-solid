import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/liujpk29w.css';
import '../../css/k/k4cb58mlp.css';
import '../../css/o/oyv9psaww.css';
import '../../css/h/hy_n8u58q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="liujpk29w"/><path class="k4cb58mlp"/><path class="oyv9psaww"/><path class="hy_n8u58q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:corner-right-up-duotone"} {...others} />);
}

export default Component;
