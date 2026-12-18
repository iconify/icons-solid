import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ed7hbbc4n.css';
import '../../css/c/cpj66kb-d.css';
import '../../css/e/e4o_yub6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ed7hbbc4n"/><path class="cpj66kb-d"/><path class="e4o_yub6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dumbbell"} {...others} />);
}

export default Component;
