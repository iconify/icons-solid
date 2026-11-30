import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h1jvk4t0t.css';
import '../../css/r/rmwt3ac0b.css';
import '../../css/p/pfuo6xbvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h1jvk4t0t"/><path class="rmwt3ac0b"/><path class="pfuo6xbvz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:watch"} {...others} />);
}

export default Component;
