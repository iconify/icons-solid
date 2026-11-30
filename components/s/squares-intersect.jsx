import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/ziyktkb4z.css';
import '../../css/x/xutdo-nbh.css';
import '../../css/z/zu24swh1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ziyktkb4z"/><path class="xutdo-nbh"/><path class="zu24swh1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-intersect"} {...others} />);
}

export default Component;
