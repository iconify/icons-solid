import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cgzgfbchf.css';
import '../../css/j/j51tdqa4q.css';
import '../../css/x/xw9s9gpmn.css';
import '../../css/t/t950zgber.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cgzgfbchf"/><path class="j51tdqa4q"/><path class="xw9s9gpmn"/><path class="t950zgber"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trash"} {...others} />);
}

export default Component;
