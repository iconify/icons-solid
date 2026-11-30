import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ad2ndbbwy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ad2ndbbwy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:reactive-resume-logo"} {...others} />);
}

export default Component;
