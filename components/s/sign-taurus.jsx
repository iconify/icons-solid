import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q3kuoz9yg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q3kuoz9yg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:sign-taurus"} {...others} />);
}

export default Component;
