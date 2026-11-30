import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xub8yobmy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xub8yobmy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dynatrace-logo"} {...others} />);
}

export default Component;
