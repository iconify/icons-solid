import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a50e49-8s.css';
import '../../css/y/ym4959b0e.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="a50e49-8s"/><path class="ym4959b0e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:temps"} {...others} />);
}

export default Component;
