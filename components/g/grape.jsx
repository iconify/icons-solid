import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mkiykccrt.css';
import '../../css/g/gkep5w8rz.css';
import '../../css/q/q6m1wxblf.css';
import '../../css/f/f13foxbvw.css';
import '../../css/s/stq8y9bih.css';
import '../../css/v/vo-dl8ipu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mkiykccrt wm-shadow"/><path class="gkep5w8rz wm-shadow"/><path class="q6m1wxblf"/><path class="f13foxbvw"/><path class="stq8y9bih"/><path class="vo-dl8ipu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:grape"} {...others} />);
}

export default Component;
