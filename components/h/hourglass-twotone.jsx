import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hf46oxbcu.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/k955bab8b.css';
import '../../css/b/bpzs1c1st.css';
import '../../css/z/zfhvl7bwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hf46oxbcu"/><g class="n52mgrb1s"><path class="k955bab8b"/><path class="bpzs1c1st"/><path class="zfhvl7bwy"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hourglass-twotone"} {...others} />);
}

export default Component;
