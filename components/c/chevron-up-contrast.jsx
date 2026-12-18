import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/thfjl4bed.css';
import '../../css/b/bkl55ky-a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="thfjl4bed"/><path class="bkl55ky-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-up-contrast"} {...others} />);
}

export default Component;
