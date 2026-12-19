import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icxgtiblu.css';
import '../../css/m/md13mmb0u.css';
import '../../css/s/syt0ru8mc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="icxgtiblu"/><path class="md13mmb0u"/><path class="syt0ru8mc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-edit-outline"} {...others} />);
}

export default Component;
