import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k79f9qbam.css';
import '../../css/m/m-l3cybud.css';
import '../../css/l/la7t_vbki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k79f9qbam"/><path class="m-l3cybud"/><path class="la7t_vbki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:share-3"} {...others} />);
}

export default Component;
