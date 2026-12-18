import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rk24clb4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rk24clb4m"/><line x1="10.25" x2="14.5" y1="13.75" y2="9.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:send"} {...others} />);
}

export default Component;
