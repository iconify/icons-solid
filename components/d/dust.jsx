import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhw1tsb1t.css';
import '../../css/l/lrchwqbvn.css';
import '../../css/t/tqt1lgdzb.css';
import '../../css/f/f6wqq5c3l.css';
import '../../css/s/svw5bsbuy.css';
import '../../css/i/ihijd1b7f.css';
import '../../css/f/fkc-k0byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="9" y1="8" y2="8"/><line x1="3" x2="11.5" y1="12" y2="12"/><line x1="3" x2="8" y1="16" y2="16"/><circle class="xhw1tsb1t"/><circle class="lrchwqbvn"/><circle class="tqt1lgdzb"/><circle class="f6wqq5c3l"/><circle class="svw5bsbuy"/><circle class="ihijd1b7f"/><circle class="fkc-k0byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dust"} {...others} />);
}

export default Component;
