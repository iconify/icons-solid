import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eye1arb-d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eye1arb-d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:codacy-logo-filled"} {...others} />);
}

export default Component;
