import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/plo974b9b.css';
import '../../css/y/yw9o6vbdd.css';
import '../../css/b/bopn9f-nb.css';
import '../../css/b/bns2rl3-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="plo974b9b"/><path class="yw9o6vbdd"/><path class="bopn9f-nb"/><path class="bns2rl3-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-square-broken"} {...others} />);
}

export default Component;
