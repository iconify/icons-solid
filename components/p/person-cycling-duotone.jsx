import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ywxishbxp.css';
import '../../css/m/mqpozn7tx.css';
import '../../css/x/xopgfnejh.css';
import '../../css/e/e_9kbi40m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ywxishbxp"/><path class="mqpozn7tx"/><path class="xopgfnejh"/><path class="e_9kbi40m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:person-cycling-duotone"} {...others} />);
}

export default Component;
