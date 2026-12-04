import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hon1hya7x.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hon1hya7x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:osv-scanner-dark"} {...others} />);
}

export default Component;
