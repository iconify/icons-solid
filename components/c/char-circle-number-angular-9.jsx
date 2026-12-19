import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xm4s2fblr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xm4s2fblr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-circle-number-angular-9"} {...others} />);
}

export default Component;
