import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/azq-dstfn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="azq-dstfn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:svgjs-logo-filled"} {...others} />);
}

export default Component;
