import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jcfgndb5g.css';
import '../../css/y/ysnteib0u.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="jcfgndb5g"/><path class="ysnteib0u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:idno"} {...others} />);
}

export default Component;
