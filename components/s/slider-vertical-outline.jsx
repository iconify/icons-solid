import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hnrkcmc5f.css';
import '../../css/s/sbc391b3t.css';
import '../../css/r/rmw7b2b5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hnrkcmc5f"/><path class="sbc391b3t"/><path class="rmw7b2b5c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-outline"} {...others} />);
}

export default Component;
