import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mirw1lbyi.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/o/osay2ob1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mirw1lbyi"/><path class="pb_gkvb_t"/><path class="osay2ob1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:colorfilter-bold"} {...others} />);
}

export default Component;
