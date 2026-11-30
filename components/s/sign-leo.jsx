import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/togvxp0eq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="togvxp0eq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:sign-leo"} {...others} />);
}

export default Component;
