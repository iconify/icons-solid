import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ix2s5bczc.css';
import '../../css/s/sowafqbmy.css';
import '../../css/p/pfme5vm0v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ix2s5bczc wm-k"/><path class="sowafqbmy wm-k"/><path class="pfme5vm0v wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:face-mask"} {...others} />);
}

export default Component;
