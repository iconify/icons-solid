import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rgi2n-bzw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rgi2n-bzw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vultr-logo-filled"} {...others} />);
}

export default Component;
