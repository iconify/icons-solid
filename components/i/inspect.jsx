import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls47oc7zt.css';
import '../../css/z/z1yzm810r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ls47oc7zt"/><path class="z1yzm810r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:inspect"} {...others} />);
}

export default Component;
