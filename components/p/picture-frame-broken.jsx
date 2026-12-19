import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4sdehbeg.css';
import '../../css/a/ahf7kkb2c.css';
import '../../css/q/qg6ple7st.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4sdehbeg"/><path class="ahf7kkb2c"/><path class="qg6ple7st"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:picture-frame-broken"} {...others} />);
}

export default Component;
