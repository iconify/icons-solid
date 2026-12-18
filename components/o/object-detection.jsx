import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yna74mnhm.css';
import '../../css/o/o5__hii-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yna74mnhm"/><circle class="o5__hii-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:object-detection"} {...others} />);
}

export default Component;
