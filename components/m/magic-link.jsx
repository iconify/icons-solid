import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4mlzebby.css';
import '../../css/y/y-goz0msp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g4mlzebby"/><path class="y-goz0msp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:magic-link"} {...others} />);
}

export default Component;
