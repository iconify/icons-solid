import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj2ferbcr.css';
import '../../css/i/iva11tb-y.css';
import '../../css/i/i218kyb6b.css';
import '../../css/r/r8yhfabfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nj2ferbcr"/><path class="iva11tb-y"/><path class="i218kyb6b"/><path class="r8yhfabfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:signal"} {...others} />);
}

export default Component;
