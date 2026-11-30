import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/du30j7y0z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="du30j7y0z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:codio-logo-filled"} {...others} />);
}

export default Component;
