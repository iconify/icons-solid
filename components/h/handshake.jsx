import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q5ehyvbhp.css';
import '../../css/a/ae25ep3ih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q5ehyvbhp"/><path class="ae25ep3ih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:handshake"} {...others} />);
}

export default Component;
