import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmewh4bne.css';
import '../../css/v/v5xie1wml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dmewh4bne"/><path class="v5xie1wml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:broccoli"} {...others} />);
}

export default Component;
