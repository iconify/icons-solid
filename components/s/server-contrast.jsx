import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z2em80bfo.css';
import '../../css/e/eh4s29bzv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z2em80bfo"/><path class="eh4s29bzv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:server-contrast"} {...others} />);
}

export default Component;
