import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aim0ujbji.css';
import '../../css/x/x0rebpmoq.css';
import '../../css/s/sk9zsmb-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aim0ujbji"/><path class="x0rebpmoq"/><circle class="sk9zsmb-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-wheelchair-mobility"} {...others} />);
}

export default Component;
