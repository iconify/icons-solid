import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kvd1zijlr.css';
import '../../css/b/bftq4gqbj.css';
import '../../css/w/w3u4y1x7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kvd1zijlr"/><path class="bftq4gqbj"/><path class="w3u4y1x7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-4-outline"} {...others} />);
}

export default Component;
