import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kohwz9b1x.css';
import '../../css/p/putxli5bn.css';
import '../../css/q/qd8m_kblk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kohwz9b1x"/><path class="putxli5bn"/><path class="qd8m_kblk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pc-case"} {...others} />);
}

export default Component;
