import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8b8nd3ej.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o8b8nd3ej"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:smartphone-rotate-2"} {...others} />);
}

export default Component;
