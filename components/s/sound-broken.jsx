import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/te_0gvbfk.css';
import '../../css/l/lioeq18ni.css';
import '../../css/o/op_atcq3h.css';
import '../../css/m/m-avqy_ou.css';
import '../../css/e/e0kt2yv0a.css';
import '../../css/m/mj3m84pye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="te_0gvbfk"/><path class="lioeq18ni"/><path class="op_atcq3h"/><path class="m-avqy_ou"/><path class="e0kt2yv0a"/><path class="mj3m84pye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sound-broken"} {...others} />);
}

export default Component;
