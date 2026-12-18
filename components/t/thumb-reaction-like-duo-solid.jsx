import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/we4uoibot.css';
import '../../css/u/uad3v2b7r.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="we4uoibot"/><path class="uad3v2b7r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-like-duo-solid"} {...others} />);
}

export default Component;
