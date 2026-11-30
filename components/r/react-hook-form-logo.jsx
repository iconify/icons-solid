import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/ji94rl0lw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ji94rl0lw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:react-hook-form-logo"} {...others} />);
}

export default Component;
