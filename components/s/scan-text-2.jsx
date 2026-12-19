import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i71cz_z7l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i71cz_z7l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:scan-text-2"} {...others} />);
}

export default Component;
