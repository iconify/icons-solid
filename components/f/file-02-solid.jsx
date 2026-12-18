import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dnq47ubis.css';
import '../../css/a/axba0xb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dnq47ubis"/><path class="axba0xb3u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-02-solid"} {...others} />);
}

export default Component;
