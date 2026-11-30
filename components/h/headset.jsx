import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uyobeybtb.css';
import '../../css/i/i9mtti5-e.css';
import '../../css/n/nqiyidbsj.css';
import '../../css/g/grin9rz7m.css';
import '../../css/u/uc16oktab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uyobeybtb"/><path class="i9mtti5-e"/><path class="nqiyidbsj"/><path class="grin9rz7m"/><path class="uc16oktab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headset"} {...others} />);
}

export default Component;
