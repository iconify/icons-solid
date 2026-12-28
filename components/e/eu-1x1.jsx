import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ieyn-bn4v.css';
import '../../css/f/ftre8kjbt.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ieyn-bn4v"/><path class="ftre8kjbt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:eu-1x1"} {...others} />);
}

export default Component;
