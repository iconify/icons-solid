import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x7d20ubjh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x7d20ubjh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cucumber-logo"} {...others} />);
}

export default Component;
