import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cfgyg9btk.css';
import '../../css/i/iosix3mwt.css';
import '../../css/b/bzh4j8b7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cfgyg9btk"/><path class="cfgyg9btk"/><path class="iosix3mwt"/><path class="bzh4j8b7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stone-duotone"} {...others} />);
}

export default Component;
