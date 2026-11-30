import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o2nkx6b_v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o2nkx6b_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:html5-logo-filled"} {...others} />);
}

export default Component;
