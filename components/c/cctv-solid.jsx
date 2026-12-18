import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wsa71fjwp.css';
import '../../css/u/utph9bc6y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wsa71fjwp"/><path class="utph9bc6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cctv-solid"} {...others} />);
}

export default Component;
