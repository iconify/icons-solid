import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nol7905ur.css';
import '../../css/r/rx09ly27c.css';
import '../../css/e/el03pypkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nol7905ur"/><path class="rx09ly27c"/><path class="el03pypkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:telescope"} {...others} />);
}

export default Component;
