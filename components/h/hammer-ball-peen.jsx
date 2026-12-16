import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sp3gydb-r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sp3gydb-r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:hammer-ball-peen"} {...others} />);
}

export default Component;
