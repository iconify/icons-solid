import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bg_m8lbpc.css';
import '../../css/l/lt-ugqu1z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="bg_m8lbpc"/><path class="lt-ugqu1z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:webssh-light"} {...others} />);
}

export default Component;
