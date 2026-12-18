import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/s/s_ljy186k.css';
import '../../css/x/xtl7iibzz.css';
import '../../css/c/c2t9cyqgg.css';
import '../../css/q/qmnzekebw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="s_ljy186k"/><path class="xtl7iibzz"/><path class="c2t9cyqgg"/><path class="qmnzekebw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-add"} {...others} />);
}

export default Component;
