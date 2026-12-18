import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfcf7rb0f.css';
import '../../css/f/fwyrihb-e.css';
import '../../css/d/dmt2y7bjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yfcf7rb0f"/><path class="fwyrihb-e"/><path class="dmt2y7bjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fog"} {...others} />);
}

export default Component;
