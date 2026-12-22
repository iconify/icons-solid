import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aidi3v1hu.css';
import '../../css/m/me7tiubnu.css';
import '../../css/o/oh73o5emu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="aidi3v1hu"/><path class="me7tiubnu"/><path class="oh73o5emu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mouse-pointer-ban"} {...others} />);
}

export default Component;
