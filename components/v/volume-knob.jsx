import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/c770yohlo.css';
import '../../css/g/gkwp87gro.css';
import '../../css/m/m_bf7_bva.css';
import '../../css/y/yk127xb-a.css';
import '../../css/o/ofy2o6fei.css';
import '../../css/a/ayxnm18un.css';
import '../../css/k/kidyotgju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><circle class="c770yohlo"/><path class="gkwp87gro"/><path class="m_bf7_bva"/><path class="yk127xb-a"/><path class="ofy2o6fei"/><path class="ayxnm18un"/><path class="kidyotgju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:volume-knob"} {...others} />);
}

export default Component;
