import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l8_jdtj6l.css';
import '../../css/z/zsrfa4b-u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l8_jdtj6l"/><path clip-rule="evenodd" class="zsrfa4b-u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:copy-copied-duo-solid"} {...others} />);
}

export default Component;
