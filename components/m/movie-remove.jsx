import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/s/s_ljy186k.css';
import '../../css/q/qmnzekebw.css';
import '../../css/e/e3jrpbb0k.css';
import '../../css/z/zfpylgbcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="s_ljy186k"/><path class="qmnzekebw"/><path class="e3jrpbb0k"/><path class="zfpylgbcs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-remove"} {...others} />);
}

export default Component;
