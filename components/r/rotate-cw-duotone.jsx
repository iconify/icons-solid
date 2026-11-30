import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5gj17g8y.css';
import '../../css/y/yiu6d6b6b.css';
import '../../css/x/xehqfdynx.css';
import '../../css/q/qrq72_-8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m5gj17g8y"/><path class="yiu6d6b6b"/><path class="xehqfdynx"/><path class="qrq72_-8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-cw-duotone"} {...others} />);
}

export default Component;
