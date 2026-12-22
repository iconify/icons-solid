import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jfv2hccwe.css';
import '../../css/m/mc2zb0bvp.css';
import '../../css/w/w0ggf-zis.css';
import '../../css/g/g4p9ygf9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jfv2hccwe"/><g class="mc2zb0bvp"><circle class="w0ggf-zis"/><circle class="g4p9ygf9b"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:delivery"} {...others} />);
}

export default Component;
