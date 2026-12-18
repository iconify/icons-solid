import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krffg2bub.css';
import '../../css/y/ywzlf8b1m.css';
import '../../css/r/rebeo_bip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5.5" y2="5.5"/><line x1="3.5" x2="20.5" y1="12" y2="12"/><line x1="3.5" x2="8" y1="18.5" y2="18.5"/><circle class="krffg2bub"/><circle class="ywzlf8b1m"/><circle class="rebeo_bip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-truncate"} {...others} />);
}

export default Component;
