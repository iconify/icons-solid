import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d4feshbgw.css';
import '../../css/h/h5zba18xq.css';
import '../../css/j/jslw_4bsc.css';
import '../../css/i/i9fzrhilo.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="d4feshbgw"/><path class="h5zba18xq"/><path class="jslw_4bsc"/><path class="i9fzrhilo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mh-1x1"} {...others} />);
}

export default Component;
