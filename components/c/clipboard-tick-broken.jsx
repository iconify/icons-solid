import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q9ehcrb4a.css';
import '../../css/h/huwe_xv9z.css';
import '../../css/v/v649s1a0b.css';
import '../../css/z/z7hlbbmfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q9ehcrb4a"/><path class="huwe_xv9z"/><path class="v649s1a0b"/><path class="z7hlbbmfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-tick-broken"} {...others} />);
}

export default Component;
