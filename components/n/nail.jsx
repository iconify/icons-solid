import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fs8mtwbtu.css';
import '../../css/v/ve7wmwbyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fs8mtwbtu"/><path class="ve7wmwbyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nail"} {...others} />);
}

export default Component;
