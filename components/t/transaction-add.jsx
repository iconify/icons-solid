import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkc_kdb9m.css';
import '../../css/h/h14rmfb8m.css';
import '../../css/i/i-3jnjfcl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vkc_kdb9m"/><path class="h14rmfb8m"/><path class="i-3jnjfcl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:transaction-add"} {...others} />);
}

export default Component;
