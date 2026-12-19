import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xswqpvxaz.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o52lmfbzi.css';
import '../../css/j/jjep318ie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xswqpvxaz"/><g class="n52mgrb1s"><path class="o52lmfbzi"/><path class="jjep318ie"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:terminal-twotone"} {...others} />);
}

export default Component;
