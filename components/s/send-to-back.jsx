import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ljeluh38y.css';
import '../../css/o/ohh44cbho.css';
import '../../css/q/qmmv7qbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ljeluh38y"/><path class="ohh44cbho"/><path class="qmmv7qbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:send-to-back"} {...others} />);
}

export default Component;
