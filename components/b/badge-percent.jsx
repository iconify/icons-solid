import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kturno1bb.css';
import '../../css/a/aqdkdqbpg.css';
import '../../css/x/x9-6qe1op.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kturno1bb"/><path class="aqdkdqbpg"/><path class="x9-6qe1op"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:badge-percent"} {...others} />);
}

export default Component;
