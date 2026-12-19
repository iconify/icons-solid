import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b95kifx6r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b95kifx6r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-left-outline"} {...others} />);
}

export default Component;
