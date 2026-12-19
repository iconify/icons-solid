import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhyx2vbqt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ib164qb-i.css';
import '../../css/x/xl742sbow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lhyx2vbqt"/><g class="n52mgrb1s"><path class="ib164qb-i"/><path class="xl742sbow"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-2-twotone"} {...others} />);
}

export default Component;
