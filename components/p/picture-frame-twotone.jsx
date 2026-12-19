import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/ahf7kkb2c.css';
import '../../css/q/qg6ple7st.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="ahf7kkb2c"/><path class="qg6ple7st"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:picture-frame-twotone"} {...others} />);
}

export default Component;
