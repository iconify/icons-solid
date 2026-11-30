import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c5e7w1bup.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c5e7w1bup"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:point-vertex"} {...others} />);
}

export default Component;
