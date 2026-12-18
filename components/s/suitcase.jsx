import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qiuqyrbol.css';
import '../../css/s/smz5vbuol.css';
import '../../css/n/nw9n6fi_j.css';
import '../../css/m/ml4bsv86u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qiuqyrbol"/><path class="smz5vbuol"/><path class="nw9n6fi_j"/><path class="ml4bsv86u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:suitcase"} {...others} />);
}

export default Component;
