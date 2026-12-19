import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b4f73qbxy.css';
import '../../css/e/ezhewh-yo.css';
import '../../css/k/ky-fj85cl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b4f73qbxy"/><path class="ezhewh-yo"/><path class="ky-fj85cl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-time-bulk"} {...others} />);
}

export default Component;
