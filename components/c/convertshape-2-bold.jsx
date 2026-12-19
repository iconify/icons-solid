import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/h/hzulycs9k.css';
import '../../css/n/no8alkdck.css';
import '../../css/v/v15l1cfpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n4kvwgnll"/><path class="hzulycs9k"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-2-bold"} {...others} />);
}

export default Component;
