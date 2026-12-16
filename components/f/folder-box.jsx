import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oh1u2bbei.css';
import '../../css/z/zvv8nm7zg.css';
import '../../css/j/j_l7ft3fr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oh1u2bbei"/><path class="zvv8nm7zg"/><path class="j_l7ft3fr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:folder-box"} {...others} />);
}

export default Component;
