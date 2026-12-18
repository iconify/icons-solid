import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxlu8obxp.css';
import '../../css/e/eukjh6xip.css';
import '../../css/n/n7hzxjbsn.css';
import '../../css/x/xkgpuwl6p.css';
import '../../css/d/daf106bif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hxlu8obxp"/><circle class="eukjh6xip"/><path class="n7hzxjbsn"/><rect class="xkgpuwl6p"/><path class="daf106bif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:watermill"} {...others} />);
}

export default Component;
