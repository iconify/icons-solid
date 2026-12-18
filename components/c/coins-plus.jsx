import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yso-d-bbt.css';
import '../../css/g/g4q8cybkb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yso-d-bbt"/><path class="g4q8cybkb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coins-plus"} {...others} />);
}

export default Component;
