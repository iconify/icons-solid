import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2upbrz3b.css';
import '../../css/d/dpnoktbcr.css';
import '../../css/m/mab5jgdsw.css';
import '../../css/d/dcjsukb6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c2upbrz3b"/><path class="dpnoktbcr"/><circle class="mab5jgdsw"/><path class="dcjsukb6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:horse-riding"} {...others} />);
}

export default Component;
