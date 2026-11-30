import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t8g7a7-ce.css';
import '../../css/v/v5ffh9nan.css';
import '../../css/r/rj-2y8_ym.css';
import '../../css/y/y6e3kecwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t8g7a7-ce"/><path class="v5ffh9nan"/><path class="rj-2y8_ym"/><path class="t8g7a7-ce"/><path class="y6e3kecwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radio-receiver-duotone"} {...others} />);
}

export default Component;
