import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xdeedftda.css';
import '../../css/n/ncu1y1bvb.css';
import '../../css/r/r47j51b6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xdeedftda"/><path class="ncu1y1bvb"/><path class="r47j51b6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:heading"} {...others} />);
}

export default Component;
