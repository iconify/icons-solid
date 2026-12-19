import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qsz7jbc9l.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/l/l0qpi1zur.css';
import '../../css/m/motyo_p-g.css';
import '../../css/m/m_gbndvsm.css';
import '../../css/w/wa-hoobin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qsz7jbc9l"/><path class="h7wqe9wcf"/><path class="l0qpi1zur"/><path class="motyo_p-g"/><path class="m_gbndvsm"/><path class="wa-hoobin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-add"} {...others} />);
}

export default Component;
