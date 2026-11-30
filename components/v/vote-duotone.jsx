import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xly85_bbb.css';
import '../../css/x/xm7r9_b9y.css';
import '../../css/b/beu8enohc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xly85_bbb"/><path class="xm7r9_b9y"/><path class="xly85_bbb"/><path class="beu8enohc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vote-duotone"} {...others} />);
}

export default Component;
