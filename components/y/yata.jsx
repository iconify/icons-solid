import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ed6qy56ay.css';
import '../../css/b/buxh6gbcy.css';
import '../../css/q/qjj1w_3jf.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ed6qy56ay"/><path class="buxh6gbcy"/><path class="qjj1w_3jf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:yata"} {...others} />);
}

export default Component;
