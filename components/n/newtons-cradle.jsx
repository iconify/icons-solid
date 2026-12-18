import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltfo8rbky.css';
import '../../css/d/d6445rb9a.css';
import '../../css/p/pvfzipbma.css';
import '../../css/c/cnomp2b_h.css';
import '../../css/l/ldodo1bnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="20.5" y1="5.5" y2="5.5"/><path class="ltfo8rbky"/><circle class="d6445rb9a"/><line x1="11.5" x2="11.5" y1="5.5" y2="14.75"/><line x1="15" x2="15" y1="5.5" y2="14.75"/><line x1="18.5" x2="18.5" y1="5.5" y2="14.75"/><circle class="pvfzipbma"/><circle class="cnomp2b_h"/><circle class="ldodo1bnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:newtons-cradle"} {...others} />);
}

export default Component;
