import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvuekd-xd.css';
import '../../css/i/izm7a_b7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yvuekd-xd"/><path class="izm7a_b7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-question-mark"} {...others} />);
}

export default Component;
