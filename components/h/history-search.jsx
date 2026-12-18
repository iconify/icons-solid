import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/badi6cbxt.css';
import '../../css/e/e5smytbqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="badi6cbxt"/><path class="e5smytbqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:history-search"} {...others} />);
}

export default Component;
