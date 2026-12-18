import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kgu189bjt.css';
import '../../css/c/crebknhmu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kgu189bjt"/><path class="crebknhmu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:water-droplet-duo-stroke"} {...others} />);
}

export default Component;
