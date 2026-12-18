import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i0al-jkdk.css';
import '../../css/d/dwfno0btt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i0al-jkdk"/><path class="dwfno0btt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:airplane-duo-stroke"} {...others} />);
}

export default Component;
