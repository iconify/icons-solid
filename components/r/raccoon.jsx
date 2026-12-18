import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l54kqgbol.css';
import '../../css/d/d2k1as4zv.css';
import '../../css/m/m8c285yip.css';
import '../../css/x/xhsg1-bwf.css';
import '../../css/y/yu9il7bdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l54kqgbol"/><path class="d2k1as4zv"/><circle class="m8c285yip"/><circle class="xhsg1-bwf"/><circle class="yu9il7bdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:raccoon"} {...others} />);
}

export default Component;
