import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m4_rs5bmq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="m4_rs5bmq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:sitewatcher-light"} {...others} />);
}

export default Component;
