import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-vuf1b5u.css';
import '../../css/k/ksry81pzn.css';
import '../../css/h/hmvdgg4xv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w-vuf1b5u"/><rect class="ksry81pzn"/><rect class="hmvdgg4xv"/><line x1="6" x2="6" y1="3.5" y2="13"/><line x1="6" x2="6" y1="16.5" y2="20.5"/><line x1="12" x2="12" y1="3.5" y2="6.5"/><line x1="12" x2="12" y1="10" y2="20.5"/><line x1="18" x2="18" y1="3.5" y2="12"/><line x1="18" x2="18" y1="15.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sliders-vertical"} {...others} />);
}

export default Component;
