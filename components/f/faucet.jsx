import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6xd0vbdx.css';
import '../../css/q/q1nnc9a1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b6xd0vbdx"/><line x1="3.25" x2="3.25" y1="6" y2="13.5"/><line x1="9" x2="9" y1="8" y2="4.5"/><line x1="6.5" x2="11.5" y1="4.5" y2="4.5"/><path class="q1nnc9a1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:faucet"} {...others} />);
}

export default Component;
