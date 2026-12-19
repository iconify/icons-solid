import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w3u4y1x7r.css';
import '../../css/o/ogrrgyb2o.css';
import '../../css/r/rsbnqvb6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w3u4y1x7r"/><path class="ogrrgyb2o"/><path class="rsbnqvb6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-outline"} {...others} />);
}

export default Component;
