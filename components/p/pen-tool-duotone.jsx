import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i0l65rb9b.css';
import '../../css/k/kgbjr2bfs.css';
import '../../css/w/was8753xj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i0l65rb9b"/><path class="kgbjr2bfs"/><path class="was8753xj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:pen-tool-duotone"} {...others} />);
}

export default Component;
