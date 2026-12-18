import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdb-worim.css';
import '../../css/s/sn-gk9bwy.css';
import '../../css/l/leknxubdp.css';
import '../../css/j/jiz088uun.css';
import '../../css/j/jqt0b1b4u.css';
import '../../css/l/l1babthtl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wdb-worim"/><path class="sn-gk9bwy"/><path class="leknxubdp"/><path class="jiz088uun"/><path class="jqt0b1b4u"/><path class="l1babthtl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sliders-vertical"} {...others} />);
}

export default Component;
