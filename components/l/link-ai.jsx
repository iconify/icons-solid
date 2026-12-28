import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xb0f4wq9e.css';
import '../../css/i/ieyq_dy7m.css';
import '../../css/b/bz18qib4u.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xb0f4wq9e"/><path class="ieyq_dy7m"/><path class="bz18qib4u"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:link-ai"} {...others} />);
}

export default Component;
