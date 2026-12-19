import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ebc5awboz.css';
import '../../css/p/pvqwkqy5w.css';
import '../../css/t/t9ihiokob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ebc5awboz"/><path class="pvqwkqy5w"/><path class="t9ihiokob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-bulk"} {...others} />);
}

export default Component;
