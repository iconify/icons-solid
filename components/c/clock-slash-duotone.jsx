import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-b9z-xjy.css';
import '../../css/t/t2-30ruft.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="p-b9z-xjy"/><path class="t2-30ruft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clock-slash-duotone"} {...others} />);
}

export default Component;
