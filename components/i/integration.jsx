import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yuv08-baz.css';
import '../../css/f/f70tqqb_s.css';
import '../../css/s/syj0bwq2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yuv08-baz"/><rect class="f70tqqb_s"/><path class="syj0bwq2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:integration"} {...others} />);
}

export default Component;
