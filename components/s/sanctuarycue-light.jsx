import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hr2h96b4x.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hr2h96b4x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:sanctuarycue-light"} {...others} />);
}

export default Component;
