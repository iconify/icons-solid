import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iiu_8sd1s.css';
import '../../css/o/oh4mirbli.css';
import '../../css/q/qe5gssbvk.css';
import '../../css/i/i7hp06uau.css';
import '../../css/p/pttysqb4g.css';
import '../../css/y/yvktv7kuk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iiu_8sd1s"/><path class="oh4mirbli"/><path class="qe5gssbvk"/><path class="i7hp06uau"/><path class="pttysqb4g"/><path class="yvktv7kuk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security-broken"} {...others} />);
}

export default Component;
