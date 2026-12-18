import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yowmedyjc.css';
import '../../css/b/bwvin5-4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yowmedyjc"/><path class="bwvin5-4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eye-check"} {...others} />);
}

export default Component;
