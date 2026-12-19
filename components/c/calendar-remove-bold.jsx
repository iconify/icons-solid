import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/w/w2c8c-rzl.css';
import '../../css/d/du5o5qbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="w2c8c-rzl"/><path class="du5o5qbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-remove-bold"} {...others} />);
}

export default Component;
