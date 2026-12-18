import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a3f-1fbkd.css';
import '../../css/d/do6mstbdq.css';
import '../../css/f/fc4ii539j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a3f-1fbkd"/><circle class="do6mstbdq"/><circle class="fc4ii539j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thought-bubble"} {...others} />);
}

export default Component;
