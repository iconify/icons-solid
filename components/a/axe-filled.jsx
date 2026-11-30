import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o2uci9bxe.css';
import '../../css/m/myl6tccpd.css';
import '../../css/o/oq_zxfbcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o2uci9bxe"/><path class="myl6tccpd"/><path class="oq_zxfbcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:axe-filled"} {...others} />);
}

export default Component;
