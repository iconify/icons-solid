import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/o/of-1o4gcl.css';
import '../../css/i/ieso0_b5c.css';
import '../../css/y/yxvldibep.css';
import '../../css/e/e-jyb6mne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="of-1o4gcl"/><path class="ieso0_b5c"/><path class="yxvldibep"/><path class="e-jyb6mne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-upload"} {...others} />);
}

export default Component;
