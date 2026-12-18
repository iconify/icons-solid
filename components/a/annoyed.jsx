import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/s/sheqrabyw.css';
import '../../css/h/h-xfac1_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="sheqrabyw"/><path class="h-xfac1_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:annoyed"} {...others} />);
}

export default Component;
