import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/lyx2a7bid.css';
import '../../css/s/srz91lb9a.css';
import '../../css/w/wr9d507lh.css';
import '../../css/w/wmoeqjbxu.css';
import '../../css/u/u5eyqs36l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="lyx2a7bid wm-k"/><path class="srz91lb9a wm-a"/><path class="wm-k wr9d507lh"/><path class="wmoeqjbxu"/><path class="u5eyqs36l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:caravan"} {...others} />);
}

export default Component;
