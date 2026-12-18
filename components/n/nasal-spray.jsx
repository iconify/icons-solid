import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoiu3bbdo.css';
import '../../css/w/wentqybyr.css';
import '../../css/d/djx31_5jy.css';
import '../../css/d/dotik7bgl.css';
import '../../css/o/o576xvbhf.css';
import '../../css/g/gqqkqjb5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="aoiu3bbdo"/><rect class="wentqybyr"/><path class="djx31_5jy"/><circle class="dotik7bgl"/><circle class="o576xvbhf"/><circle class="gqqkqjb5y"/><line x1="9.5" x2="14.5" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nasal-spray"} {...others} />);
}

export default Component;
