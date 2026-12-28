import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/si89s52dn.css';
import '../../css/c/cu6so-m6c.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="si89s52dn"/><circle class="cu6so-m6c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pw-1x1"} {...others} />);
}

export default Component;
