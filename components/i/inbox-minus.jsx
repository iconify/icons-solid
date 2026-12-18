import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/e/e4ze9brdi.css';
import '../../css/s/sgfw_s7za.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p37xhb2ss"/><path class="e4ze9brdi"/><path class="sgfw_s7za"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-minus"} {...others} />);
}

export default Component;
