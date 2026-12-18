import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j5g3u6b0q.css';
import '../../css/c/chs_06w8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j5g3u6b0q"/><line x1="6.5" x2="16.5" y1="9" y2="9"/><path class="chs_06w8q"/><line x1="12" x2="12" y1="14" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:one-way-sign"} {...others} />);
}

export default Component;
