import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/f/foa5-pg7f.css';
import '../../css/g/g5uql8ufr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="foa5-pg7f"/><path class="g5uql8ufr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-end-horizontal"} {...others} />);
}

export default Component;
