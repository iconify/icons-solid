import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/x/x-qm3_zev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="x-qm3_zev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:high-quality"} {...others} />);
}

export default Component;
