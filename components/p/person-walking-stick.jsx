import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iuxcz9ser.css';
import '../../css/p/pq93lzbdp.css';
import '../../css/m/mwri_-bkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iuxcz9ser"/><path class="pq93lzbdp"/><circle class="mwri_-bkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-walking-stick"} {...others} />);
}

export default Component;
