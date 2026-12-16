import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3g08yb9s.css';
import '../../css/l/lwsc-oe9o.css';
import '../../css/h/hjufsfbhx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k z3g08yb9s"/><path class="lwsc-oe9o wm-k"/><path class="hjufsfbhx wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:dumpling"} {...others} />);
}

export default Component;
