import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wyb88thfh.css';
import '../../css/a/a6rbs2b5e.css';
import '../../css/w/wtcsu2bhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wyb88thfh"/><path class="a6rbs2b5e"/><path class="wtcsu2bhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:ice-cream-cone"} {...others} />);
}

export default Component;
