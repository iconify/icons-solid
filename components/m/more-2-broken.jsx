import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/shj8-67ph.css';
import '../../css/f/fnfi0yiwp.css';
import '../../css/s/sw4v-vbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="shj8-67ph"/><path class="fnfi0yiwp"/><path class="sw4v-vbpa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-2-broken"} {...others} />);
}

export default Component;
