import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n_2ssbbfh.css';
import '../../css/v/vajqolbcv.css';
import '../../css/l/lzbi8bsme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="n_2ssbbfh"/><circle class="vajqolbcv"/><line x1="8" x2="8" y1="16.66" y2="21"/><line x1="12" x2="12" y1="16.66" y2="21"/><path class="lzbi8bsme"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:buzzer"} {...others} />);
}

export default Component;
