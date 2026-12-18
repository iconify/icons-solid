import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iz484x0xi.css';
import '../../css/b/b3qq3rbes.css';
import '../../css/t/tbac2icpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iz484x0xi"/><rect class="b3qq3rbes"/><path class="tbac2icpv"/><line x1="18.5" x2="18.5" y1="10.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cough-syrup"} {...others} />);
}

export default Component;
