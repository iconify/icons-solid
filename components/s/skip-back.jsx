import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qlf0rubjl.css';
import '../../css/r/rdg4cvwiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qlf0rubjl"/><path class="rdg4cvwiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:skip-back"} {...others} />);
}

export default Component;
