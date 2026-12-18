import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-hlk2h8i.css';
import '../../css/l/l6l6l-myy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-hlk2h8i"/><path class="l6l6l-myy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sleep-mask"} {...others} />);
}

export default Component;
