import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/ft9vccckv.css';
import '../../css/t/tdm_zvb2y.css';
import '../../css/a/a_uxj1nsa.css';
import '../../css/l/l__y14txh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ft9vccckv"/><path class="tdm_zvb2y"/><line x1="7" x2="7" y1="8.5" y2="14"/><path class="a_uxj1nsa"/><circle class="l__y14txh"/><line x1="6" x2="8" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hotel-key"} {...others} />);
}

export default Component;
