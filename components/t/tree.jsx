import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s262rl-xi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s262rl-xi"/><line x1="12" x2="12" y1="21.25" y2="11.5"/><line x1="12" x2="9.75" y1="15.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tree"} {...others} />);
}

export default Component;
