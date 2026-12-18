import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rp25bzb8f.css';
import '../../css/v/vs02zvwjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rp25bzb8f"/><path class="vs02zvwjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smoke"} {...others} />);
}

export default Component;
