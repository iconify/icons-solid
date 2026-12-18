import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dznc_wluh.css';
import '../../css/m/msenvebwa.css';
import '../../css/j/jvzejtoax.css';
import '../../css/w/w1ad0nb_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dznc_wluh"/><path class="msenvebwa"/><path class="jvzejtoax"/><path class="w1ad0nb_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:electricity"} {...others} />);
}

export default Component;
