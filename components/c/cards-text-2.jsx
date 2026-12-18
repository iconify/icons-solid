import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l16hze84j.css';
import '../../css/y/yx-m5ccfb.css';
import '../../css/v/v__bkp4wh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l16hze84j"/><path class="yx-m5ccfb"/><path class="v__bkp4wh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cards-text-2"} {...others} />);
}

export default Component;
