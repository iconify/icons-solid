import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ih6e3ih3i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ih6e3ih3i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:uranus"} {...others} />);
}

export default Component;
