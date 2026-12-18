import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y0abvyb8z.css';
import '../../css/j/j7in5c3jq.css';
import '../../css/h/hqb71gbvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y0abvyb8z"/><path class="j7in5c3jq"/><path class="hqb71gbvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shapes"} {...others} />);
}

export default Component;
