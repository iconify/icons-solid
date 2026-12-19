import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o95cbcc4e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o95cbcc4e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:road-s-bend-pin"} {...others} />);
}

export default Component;
