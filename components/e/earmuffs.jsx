import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eye3pcb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eye3pcb2l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:earmuffs"} {...others} />);
}

export default Component;
