import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lw895pnnz.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="lw895pnnz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch-bold"} {...others} />);
}

export default Component;
