import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c6fybublw.css';
import '../../css/s/svciewc0i.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="c6fybublw"/><path class="svciewc0i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:vast-light"} {...others} />);
}

export default Component;
