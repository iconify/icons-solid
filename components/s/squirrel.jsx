import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6p68lpoe.css';
import '../../css/v/vkkqk5bct.css';
import '../../css/u/u68nk_wpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a6p68lpoe"/><path class="vkkqk5bct"/><circle class="u68nk_wpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:squirrel"} {...others} />);
}

export default Component;
