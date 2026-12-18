import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/obipuszoe.css';
import '../../css/w/wz1lycbws.css';
import '../../css/m/mc5om-8zw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="obipuszoe"/><path class="wz1lycbws"/><path class="mc5om-8zw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fuel"} {...others} />);
}

export default Component;
