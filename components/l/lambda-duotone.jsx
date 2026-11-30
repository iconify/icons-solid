import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/quq_jfbpu.css';
import '../../css/e/ejdgzdbvo.css';
import '../../css/i/ila84ib-y.css';
import '../../css/a/aadngtb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="quq_jfbpu"/><path class="ejdgzdbvo"/><path class="ila84ib-y"/><path class="aadngtb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lambda-duotone"} {...others} />);
}

export default Component;
