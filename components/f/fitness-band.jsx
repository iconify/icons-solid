import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8wy1vo1b.css';
import '../../css/m/mm01qab1u.css';
import '../../css/q/qxafm5b4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c8wy1vo1b"/><path class="mm01qab1u"/><path class="qxafm5b4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fitness-band"} {...others} />);
}

export default Component;
