import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xduu25xfy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xduu25xfy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:aspect-semi-square"} {...others} />);
}

export default Component;
