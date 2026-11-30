import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f6_7g4rdz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f6_7g4rdz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:umbraco-logo-filled"} {...others} />);
}

export default Component;
