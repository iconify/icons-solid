import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m7jop9i9z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m7jop9i9z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:arrows-from-axis-horizontal"} {...others} />);
}

export default Component;
