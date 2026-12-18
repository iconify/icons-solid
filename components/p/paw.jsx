import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgsfqgb9j.css';
import '../../css/z/z-isw8bgc.css';
import '../../css/n/nzjzyobpt.css';
import '../../css/x/xbqi-7b_j.css';
import '../../css/i/iol4qtggu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgsfqgb9j"/><path class="z-isw8bgc"/><path class="nzjzyobpt"/><path class="xbqi-7b_j"/><path class="iol4qtggu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:paw"} {...others} />);
}

export default Component;
