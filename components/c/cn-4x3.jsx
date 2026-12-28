import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vhcyn02em.css';
import '../../css/b/bhun4bgzi.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="vhcyn02em"/><path class="bhun4bgzi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cn-4x3"} {...others} />);
}

export default Component;
