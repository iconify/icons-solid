import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mrbyyx6jt.css';
import '../../css/o/o3ju4jbro.css';
import '../../css/l/l0m-zvbmm.css';
import '../../css/h/hsklo-bqi.css';
import '../../css/c/c7ih5tbce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="mrbyyx6jt"/><path class="o3ju4jbro"/><path class="l0m-zvbmm"/><path class="hsklo-bqi"/><path class="c7ih5tbce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:soup"} {...others} />);
}

export default Component;
