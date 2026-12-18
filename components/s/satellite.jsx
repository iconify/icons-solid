import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ons53cb4g.css';
import '../../css/j/j1abn2bkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ons53cb4g"/><path class="j1abn2bkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:satellite"} {...others} />);
}

export default Component;
