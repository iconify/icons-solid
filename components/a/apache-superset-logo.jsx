import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bsg43yrgz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bsg43yrgz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apache-superset-logo"} {...others} />);
}

export default Component;
