import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xcw3yk-ju.css';
import '../../css/l/lpep-13yd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xcw3yk-ju"/><path class="lpep-13yd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:copy"} {...others} />);
}

export default Component;
