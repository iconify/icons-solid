import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hemjizbas.css';
import '../../css/q/qmw07otma.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hemjizbas"/><path class="qmw07otma"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:water-droplet-contrast"} {...others} />);
}

export default Component;
