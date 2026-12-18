import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/y/y6x57nb8d.css';
import '../../css/z/zc4-cac8c.css';
import '../../css/j/jdr7sz4-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="y6x57nb8d"/><path class="zc4-cac8c"/><path class="jdr7sz4-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:dollar-square"} {...others} />);
}

export default Component;
