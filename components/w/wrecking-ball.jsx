import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c3aio3bka.css';
import '../../css/d/d7xvtxegn.css';
import '../../css/g/griuh6b0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c3aio3bka"/><line x1="6" x2="16.5" y1="16" y2="3"/><line x1="16.5" x2="16.5" y1="3" y2="11.5"/><circle class="d7xvtxegn"/><path class="griuh6b0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wrecking-ball"} {...others} />);
}

export default Component;
