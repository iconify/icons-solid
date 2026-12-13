import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qn_dbielq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cohh7wp_m.css';
import '../../css/z/z22pa_abe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qn_dbielq secondary"/><g class="dt0cm9dhy primary"><path class="cohh7wp_m"/><path class="z22pa_abe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:vue-duo"} {...others} />);
}

export default Component;
