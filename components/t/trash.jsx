import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/poyu3w75y.css';
import '../../css/j/j51tdqa4q.css';
import '../../css/x/xw9s9gpmn.css';
import '../../css/w/wxqnzth7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="poyu3w75y"/><path class="j51tdqa4q"/><path class="xw9s9gpmn"/><path class="wxqnzth7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trash"} {...others} />);
}

export default Component;
