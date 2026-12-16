import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x7vmc2vfg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k x7vmc2vfg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:blocks-gloss"} {...others} />);
}

export default Component;
