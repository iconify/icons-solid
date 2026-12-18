import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xlskegixs.css';
import '../../css/t/tj49qp4rl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xlskegixs"/><line x1="2.75" x2="21.25" y1="18.5" y2="18.5"/><path class="tj49qp4rl"/><line x1="7.5" x2="11.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chalkboard"} {...others} />);
}

export default Component;
