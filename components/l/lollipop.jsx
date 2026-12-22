import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wnmyxi-ms.css';
import '../../css/z/zmb1hmpii.css';
import '../../css/i/i-5lkfbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wnmyxi-ms"/><path class="zmb1hmpii"/><path class="i-5lkfbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:lollipop"} {...others} />);
}

export default Component;
