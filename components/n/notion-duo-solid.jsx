import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/osi_k__za.css';
import '../../css/h/h9be41bds.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="osi_k__za"/><path class="h9be41bds"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notion-duo-solid"} {...others} />);
}

export default Component;
