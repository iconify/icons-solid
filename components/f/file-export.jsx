import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlydxd_ei.css';
import '../../css/l/lcgbj077i.css';
import '../../css/l/lzmhjxb-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vlydxd_ei"/><path class="lcgbj077i"/><line x1="10" x2="21" y1="15" y2="15"/><path class="lzmhjxb-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-export"} {...others} />);
}

export default Component;
