import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fqpm0etgy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fqpm0etgy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wagmi-logo"} {...others} />);
}

export default Component;
