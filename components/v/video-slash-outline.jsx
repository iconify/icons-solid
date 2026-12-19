import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hebmc5lqe.css';
import '../../css/m/m4fc4ibpc.css';
import '../../css/a/a65ttgbec.css';
import '../../css/l/lwmluybuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hebmc5lqe"/><path class="m4fc4ibpc"/><path class="a65ttgbec"/><path class="lwmluybuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-slash-outline"} {...others} />);
}

export default Component;
