import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nxnh5q1qh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nxnh5q1qh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:git-merge-2"} {...others} />);
}

export default Component;
