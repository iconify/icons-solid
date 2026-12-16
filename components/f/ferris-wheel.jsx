import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ihzn3xb4h.css';
import '../../css/j/j906zdsak.css';
import '../../css/i/iajcwqeff.css';
import '../../css/l/lqceywyut.css';
import '../../css/o/orjcxgxpi.css';
import '../../css/h/h9hqozbfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ihzn3xb4h"/><path class="j906zdsak"/><path class="iajcwqeff wm-shine"/><path class="lqceywyut wm-k"/><path class="orjcxgxpi wm-a"/><path class="h9hqozbfx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ferris-wheel"} {...others} />);
}

export default Component;
