import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s78uyw5sf.css';
import '../../css/q/qjfzgpysx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s78uyw5sf"/><path class="qjfzgpysx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:tablet-smartphone"} {...others} />);
}

export default Component;
