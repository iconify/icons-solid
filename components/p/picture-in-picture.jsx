import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jge5ffb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jge5ffb2l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:picture-in-picture"} {...others} />);
}

export default Component;
