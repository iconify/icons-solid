import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vmu4npywa.css';
import '../../css/t/t5cm36bpd.css';
import '../../css/l/lykv9eo9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vmu4npywa"/><path class="t5cm36bpd"/><path class="lykv9eo9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-bulk"} {...others} />);
}

export default Component;
