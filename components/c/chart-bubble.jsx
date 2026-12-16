import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/ptfux1bqz.css';
import '../../css/m/mb7hzzbbz.css';
import '../../css/h/h8hcgxbzu.css';
import '../../css/t/tsi161bqh.css';
import '../../css/c/czire3ble.css';
import '../../css/a/abftzfwwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ptfux1bqz"/><path class="mb7hzzbbz wm-shine"/><path class="h8hcgxbzu wm-k"/><path class="tsi161bqh wm-a"/><path class="czire3ble"/><path class="abftzfwwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-bubble"} {...others} />);
}

export default Component;
