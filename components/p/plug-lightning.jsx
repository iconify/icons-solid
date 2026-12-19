import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kh4pv9eim.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kh4pv9eim"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:plug-lightning"} {...others} />);
}

export default Component;
