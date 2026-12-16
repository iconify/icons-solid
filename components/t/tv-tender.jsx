import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t3dce1b6r.css';
import '../../css/h/h-_h5gbjg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="t3dce1b6r"/><path class="h-_h5gbjg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:tv-tender"} {...others} />);
}

export default Component;
