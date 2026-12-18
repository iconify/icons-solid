import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/s/s_ljy186k.css';
import '../../css/z/zk8p29bae.css';
import '../../css/p/p_6k_5q2i.css';
import '../../css/q/qmnzekebw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="s_ljy186k"/><path class="zk8p29bae"/><path class="p_6k_5q2i"/><path class="qmnzekebw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-clock"} {...others} />);
}

export default Component;
