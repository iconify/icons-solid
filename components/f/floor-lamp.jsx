import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ncr15lbag.css';
import '../../css/m/mskls4bft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ncr15lbag"/><line x1="12" x2="12" y1="7.5" y2="19.5"/><path class="mskls4bft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:floor-lamp"} {...others} />);
}

export default Component;
