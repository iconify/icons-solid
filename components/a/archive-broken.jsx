import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eap51tb-u.css';
import '../../css/y/yitye5bah.css';
import '../../css/q/qwo_2ccds.css';
import '../../css/r/ro9lmibbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eap51tb-u"/><path class="yitye5bah"/><path class="qwo_2ccds"/><path class="ro9lmibbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-broken"} {...others} />);
}

export default Component;
