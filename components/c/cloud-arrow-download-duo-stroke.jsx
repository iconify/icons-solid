import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f5rbwyl9e.css';
import '../../css/u/ubz-5z5nl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f5rbwyl9e"/><path class="ubz-5z5nl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-arrow-download-duo-stroke"} {...others} />);
}

export default Component;
