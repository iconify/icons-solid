import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w1oxzffcj.css';
import '../../css/k/kv4pzvbhh.css';
import '../../css/x/x1f58ab9q.css';
import '../../css/d/d4l7s105x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w1oxzffcj"/><path class="kv4pzvbhh"/><path class="x1f58ab9q"/><path class="d4l7s105x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace-all"} {...others} />);
}

export default Component;
