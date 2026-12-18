import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hld99_z5r.css';
import '../../css/j/jnkqekgzy.css';
import '../../css/j/jlyr9zb8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hld99_z5r"/><path class="jnkqekgzy"/><path class="jlyr9zb8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-check-2"} {...others} />);
}

export default Component;
