import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjqd7ivvf.css';
import '../../css/u/u07_ou-gr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xjqd7ivvf"/><path class="u07_ou-gr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:rocket"} {...others} />);
}

export default Component;
