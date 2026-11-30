import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u5de3n5ym.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u5de3n5ym"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:aspect-semi-sextile"} {...others} />);
}

export default Component;
