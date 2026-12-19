import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hi1r23boa.css';
import '../../css/g/g4qxrw1_k.css';
import '../../css/x/xghmgwbew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hi1r23boa"/><path class="g4qxrw1_k"/><path class="xghmgwbew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-2-broken"} {...others} />);
}

export default Component;
