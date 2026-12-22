import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yjylwacjx.css';
import '../../css/j/jo54ovb7k.css';
import '../../css/u/uwoy0ibdo.css';
import '../../css/x/x8vpgqb1y.css';
import '../../css/j/j2lx8fbve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="yjylwacjx"/><path class="jo54ovb7k"/><path class="uwoy0ibdo"/><path class="x8vpgqb1y"/><path class="j2lx8fbve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-search"} {...others} />);
}

export default Component;
