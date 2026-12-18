import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rani9crjk.css';
import '../../css/e/ej1ir4fwb.css';
import '../../css/n/nexzomvoz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rani9crjk"/><path class="ej1ir4fwb"/><path class="nexzomvoz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:simcard-2"} {...others} />);
}

export default Component;
