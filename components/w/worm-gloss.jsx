import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3bn3yf1z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k z3bn3yf1z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:worm-gloss"} {...others} />);
}

export default Component;
