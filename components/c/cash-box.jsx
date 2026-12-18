import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqju40boj.css';
import '../../css/n/nzym2pdoq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jqju40boj"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><path class="nzym2pdoq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cash-box"} {...others} />);
}

export default Component;
