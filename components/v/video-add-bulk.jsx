import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qzyum5-6f.css';
import '../../css/g/g5fo3rhkx.css';
import '../../css/g/gcvmejbpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qzyum5-6f"/><path class="g5fo3rhkx"/><path class="gcvmejbpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-add-bulk"} {...others} />);
}

export default Component;
