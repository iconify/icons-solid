import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yms5d9bsd.css';
import '../../css/t/tuabb2bji.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/k/k1lkxhbgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yms5d9bsd"/><path class="tuabb2bji"/><circle class="jmxpclb3m"/><circle class="k1lkxhbgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:geology"} {...others} />);
}

export default Component;
