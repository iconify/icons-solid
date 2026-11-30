import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gjb8kjwdj.css';
import '../../css/t/tuikpebik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gjb8kjwdj"/><path class="tuikpebik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:table-of-contents"} {...others} />);
}

export default Component;
