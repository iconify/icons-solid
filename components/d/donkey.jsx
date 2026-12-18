import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5zo9qb_h.css';
import '../../css/r/rgzya-b8n.css';
import '../../css/s/s8qtihbhj.css';
import '../../css/s/s6eb0i0cy.css';
import '../../css/i/i0b8f6k6f.css';
import '../../css/z/ze-7tobtt.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u5zo9qb_h"/><path class="rgzya-b8n"/><circle class="s8qtihbhj"/><circle class="s6eb0i0cy"/><path class="i0b8f6k6f"/><circle class="ze-7tobtt"/><circle class="bpnpvac6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:donkey"} {...others} />);
}

export default Component;
