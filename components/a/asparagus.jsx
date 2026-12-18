import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xukc-uvwd.css';
import '../../css/x/xfvz8zbsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xukc-uvwd"/><rect class="xfvz8zbsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:asparagus"} {...others} />);
}

export default Component;
