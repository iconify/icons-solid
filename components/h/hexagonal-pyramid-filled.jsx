import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n88u7iw6r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n88u7iw6r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:hexagonal-pyramid-filled"} {...others} />);
}

export default Component;
