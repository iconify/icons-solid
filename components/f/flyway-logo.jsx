import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w_1qsoq-t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w_1qsoq-t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flyway-logo"} {...others} />);
}

export default Component;
