import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/op0-6xapx.css';
import '../../css/m/m5mh_whzv.css';
import '../../css/g/g01vwbcta.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="op0-6xapx"/><path class="m5mh_whzv"/><path class="g01vwbcta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:message-square"} {...others} />);
}

export default Component;
