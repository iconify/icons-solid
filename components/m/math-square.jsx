import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lrp6b1zql.css';
import '../../css/n/ncq1nbbyf.css';
import '../../css/n/n--471_9l.css';
import '../../css/m/mvqtdseld.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="lrp6b1zql"/><path class="ncq1nbbyf"/><path class="n--471_9l"/><path class="mvqtdseld"/><path class="yl6o83_mn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:math-square"} {...others} />);
}

export default Component;
