import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mri8wzt3n.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q5qo60b5l.css';
import '../../css/s/s6ve_lebn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mri8wzt3n secondary"/><g class="dt0cm9dhy primary"><path class="q5qo60b5l"/><path class="s6ve_lebn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:headlight-low-duo"} {...others} />);
}

export default Component;
