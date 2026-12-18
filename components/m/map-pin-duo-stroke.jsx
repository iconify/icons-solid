import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pnigqjbjl.css';
import '../../css/r/rwzfq29ln.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pnigqjbjl"/><path class="rwzfq29ln"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-pin-duo-stroke"} {...others} />);
}

export default Component;
