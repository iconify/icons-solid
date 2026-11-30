import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jpclgzmvj.css';
import '../../css/p/pwu3ikbcy.css';
import '../../css/u/u8pquzltu.css';
import '../../css/l/lowaa29tb.css';
import '../../css/g/g8np40cdm.css';
import '../../css/g/g6i-kkbvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jpclgzmvj"/><path class="pwu3ikbcy"/><path class="u8pquzltu"/><path class="lowaa29tb"/><path class="g8np40cdm"/><path class="g6i-kkbvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-open-filled"} {...others} />);
}

export default Component;
