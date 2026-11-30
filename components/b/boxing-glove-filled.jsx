import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_9yt1h1b.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="t_9yt1h1b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:boxing-glove-filled"} {...others} />);
}

export default Component;
