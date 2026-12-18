import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynb7y4bgt.css';
import '../../css/c/c5227obte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ynb7y4bgt"/><path class="c5227obte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-mirror"} {...others} />);
}

export default Component;
