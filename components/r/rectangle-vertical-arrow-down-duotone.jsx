import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nuflw8ttt.css';
import '../../css/w/wxy7qktvt.css';
import '../../css/x/xoz-66bgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nuflw8ttt"/><path class="wxy7qktvt"/><path class="xoz-66bgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:rectangle-vertical-arrow-down-duotone"} {...others} />);
}

export default Component;
