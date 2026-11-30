import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cqz9x5b3b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cqz9x5b3b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cockroach-labs-logo"} {...others} />);
}

export default Component;
