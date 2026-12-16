import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ieficqmxq.css';
import '../../css/y/ytcvp6b-r.css';
import '../../css/s/s033v5dpu.css';
import '../../css/q/qmfj0-yyh.css';
import '../../css/l/li-fg5bia.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ieficqmxq"/><path class="wm-shine ytcvp6b-r"/><path class="s033v5dpu wm-k"/><path class="qmfj0-yyh wm-a"/><path class="li-fg5bia wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:heater"} {...others} />);
}

export default Component;
