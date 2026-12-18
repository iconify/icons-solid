import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggeyoc39u.css';
import '../../css/v/vpf7fo44g.css';
import '../../css/w/wtl1l5b-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ggeyoc39u"/><circle class="vpf7fo44g"/><path class="wtl1l5b-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:live-shopping"} {...others} />);
}

export default Component;
