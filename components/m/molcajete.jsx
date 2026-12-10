import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fo0xidoqh.css';
import '../../css/w/w5j6-ob7f.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="fo0xidoqh"/><path class="w5j6-ob7f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:molcajete"} {...others} />);
}

export default Component;
