import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o5__hii-l.css';
import '../../css/i/iuh54ubpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o5__hii-l"/><path class="iuh54ubpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:glow"} {...others} />);
}

export default Component;
