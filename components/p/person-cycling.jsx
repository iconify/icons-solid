import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g47xj2byz.css';
import '../../css/n/nt2p8qbuy.css';
import '../../css/s/siwpi3bct.css';
import '../../css/g/gmlqsxcwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="g47xj2byz wm-k"/><path class="nt2p8qbuy wm-a"/><path class="siwpi3bct wm-k"/><path class="gmlqsxcwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:person-cycling"} {...others} />);
}

export default Component;
