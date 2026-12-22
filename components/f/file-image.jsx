import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k960nkfyr.css';
import '../../css/j/j26kxsbck.css';
import '../../css/u/u5sprub7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k960nkfyr"/><path class="j26kxsbck"/><path class="u5sprub7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-image"} {...others} />);
}

export default Component;
