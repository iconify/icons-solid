import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n0de2hb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n0de2hb0y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cncf-logo-filled"} {...others} />);
}

export default Component;
