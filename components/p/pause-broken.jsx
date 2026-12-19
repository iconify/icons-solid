import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kab6k9b_o.css';
import '../../css/i/i-98bt6os.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kab6k9b_o"/><path class="i-98bt6os"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pause-broken"} {...others} />);
}

export default Component;
