import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qafj09h4h.css';
import '../../css/k/klz58abbn.css';
import '../../css/y/y4_g_gmis.css';
import '../../css/h/h7itqpdkz.css';
import '../../css/c/cevk389my.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qafj09h4h"/><path class="klz58abbn"/><path class="y4_g_gmis"/><path class="h7itqpdkz"/><path class="cevk389my"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:theater-mode-off"} {...others} />);
}

export default Component;
