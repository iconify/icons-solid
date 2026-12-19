import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l72_67bvi.css';
import '../../css/r/r9k3ijbww.css';
import '../../css/c/cnpwz0bsg.css';
import '../../css/v/vagagtm_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l72_67bvi"/><path class="r9k3ijbww"/><path class="cnpwz0bsg"/><path class="vagagtm_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-remove-outline"} {...others} />);
}

export default Component;
