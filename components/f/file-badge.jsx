import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/dxcgbabnf.css';
import '../../css/v/vlmrfzn2q.css';
import '../../css/i/ip02hhn4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="dxcgbabnf"/><path class="vlmrfzn2q"/><path class="ip02hhn4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-badge"} {...others} />);
}

export default Component;
