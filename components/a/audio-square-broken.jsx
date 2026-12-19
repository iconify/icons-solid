import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/l/l4177xb0m.css';
import '../../css/k/krh40xbpk.css';
import '../../css/o/o3kwu0bas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="seg7yc65s"/><path class="l4177xb0m"/><path class="krh40xbpk"/><path class="o3kwu0bas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:audio-square-broken"} {...others} />);
}

export default Component;
