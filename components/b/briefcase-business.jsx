import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sg9w8_b5m.css';
import '../../css/r/r4h1hdaxx.css';
import '../../css/l/l5q714v4i.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sg9w8_b5m"/><path class="r4h1hdaxx"/><path class="l5q714v4i"/><path class="ar4uzraji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:briefcase-business"} {...others} />);
}

export default Component;
