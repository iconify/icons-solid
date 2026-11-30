import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/n/nkbexobcx.css';
import '../../css/k/k8m_k4b6k.css';
import '../../css/s/s006q5byj.css';
import '../../css/e/ejbrflbca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x26a8iq1c"/><path class="nkbexobcx"/><path class="k8m_k4b6k"/><path class="s006q5byj"/><path class="ejbrflbca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-center-horizontal"} {...others} />);
}

export default Component;
