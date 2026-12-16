import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dlzfiwbia.css';
import '../../css/o/odzsinbaw.css';
import '../../css/n/n_i4zsbxu.css';
import '../../css/g/glx3n-eht.css';
import '../../css/l/l-11vve4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="dlzfiwbia wm-shadow"/><path class="odzsinbaw wm-shadow"/><path class="n_i4zsbxu"/><path class="glx3n-eht"/><path class="l-11vve4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:guitar"} {...others} />);
}

export default Component;
