import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gs0-59suo.css';
import '../../css/t/tdsdo0bzn.css';
import '../../css/s/s941z6cat.css';
import '../../css/y/y_w5x4jkz.css';
import '../../css/d/d_esk5bxe.css';
import '../../css/w/w8r8t-got.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gs0-59suo"/><path class="tdsdo0bzn"/><path class="s941z6cat"/><path class="y_w5x4jkz"/><path class="d_esk5bxe"/><path class="w8r8t-got"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:template-filled"} {...others} />);
}

export default Component;
