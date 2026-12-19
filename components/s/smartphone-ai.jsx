import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o5dr6tbxu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o5dr6tbxu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:smartphone-ai"} {...others} />);
}

export default Component;
