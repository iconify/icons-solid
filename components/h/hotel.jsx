import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/ppj6xqmsd.css';
import '../../css/l/lsma3ibsn.css';
import '../../css/x/x_pf7acxz.css';
import '../../css/o/oc2_occow.css';
import '../../css/o/opweo0-9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ppj6xqmsd"/><path class="lsma3ibsn"/><path class="x_pf7acxz"/><path class="oc2_occow"/><path class="opweo0-9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:hotel"} {...others} />);
}

export default Component;
