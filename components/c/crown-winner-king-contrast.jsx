import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ygzg-r4zz.css';
import '../../css/u/uz50y2bke.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ygzg-r4zz"/><path class="uz50y2bke"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crown-winner-king-contrast"} {...others} />);
}

export default Component;
