import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/upzjthb1q.css';
import '../../css/j/jna-ijbun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="upzjthb1q"/><path class="jna-ijbun"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:number-6"} {...others} />);
}

export default Component;
