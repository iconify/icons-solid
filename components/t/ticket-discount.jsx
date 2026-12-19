import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/x/xwztl5b7n.css';
import '../../css/x/xf9isfb7k.css';
import '../../css/g/g-0tpo9rk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="xwztl5b7n"/><path class="xf9isfb7k"/><path class="g-0tpo9rk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-discount"} {...others} />);
}

export default Component;
