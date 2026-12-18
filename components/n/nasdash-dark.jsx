import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ck9n_0vnm.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ck9n_0vnm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:nasdash-dark"} {...others} />);
}

export default Component;
