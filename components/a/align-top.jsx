import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wychwvbfb.css';
import '../../css/k/k2o_d5bjn.css';
import '../../css/e/edbphdcgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wychwvbfb"/><path class="k2o_d5bjn"/><path class="edbphdcgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-top"} {...others} />);
}

export default Component;
