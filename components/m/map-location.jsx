import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/bueohwb1z.css';
import '../../css/m/mc8zhcomf.css';
import '../../css/i/izq57abyq.css';
import '../../css/k/kq_a2ynti.css';
import '../../css/y/yh0chbzbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="bueohwb1z"/><path class="mc8zhcomf"/><path class="izq57abyq"/><path class="kq_a2ynti"/><path class="yh0chbzbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:map-location"} {...others} />);
}

export default Component;
