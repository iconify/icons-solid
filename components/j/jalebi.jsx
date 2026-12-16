import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tss30l7wy.css';
import '../../css/z/z76xnbbbg.css';
import '../../css/r/rxrg1bccm.css';
import '../../css/w/wb3f-ob_e.css';
import '../../css/m/m87bhr7ev.css';
import '../../css/v/v0b117v9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="tss30l7wy wm-shadow"/><path class="wm-shadow z76xnbbbg"/><path class="rxrg1bccm wm-shadow"/><path class="wb3f-ob_e wm-k"/><path class="m87bhr7ev wm-k"/><path class="v0b117v9k wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:jalebi"} {...others} />);
}

export default Component;
