import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/obp4hw1an.css';
import '../../css/x/xc1zn0pnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="obp4hw1an"/><path class="xc1zn0pnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:egg"} {...others} />);
}

export default Component;
