import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j6nmbxb0z.css';
import '../../css/o/o5kh9ur_z.css';
import '../../css/r/r5ugkn1zr.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j6nmbxb0z"/><path class="o5kh9ur_z"/><path class="r5ugkn1zr"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hard-drive-ai"} {...others} />);
}

export default Component;
