import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdsdo0bzn.css';
import '../../css/y/y_w5x4jkz.css';
import '../../css/w/w8r8t-got.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tdsdo0bzn"/><path class="y_w5x4jkz"/><path class="w8r8t-got"/><path class="tdsdo0bzn"/><path class="y_w5x4jkz"/><path class="w8r8t-got"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:template-duotone"} {...others} />);
}

export default Component;
