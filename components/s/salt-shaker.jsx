import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy2tbhbyu.css';
import '../../css/q/qiw9l4beq.css';
import '../../css/w/w84i3zbuw.css';
import '../../css/s/s_tt2vyhi.css';
import '../../css/k/kqnkdgbcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fy2tbhbyu"/><path class="qiw9l4beq"/><circle class="w84i3zbuw"/><circle class="s_tt2vyhi"/><circle class="kqnkdgbcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:salt-shaker"} {...others} />);
}

export default Component;
