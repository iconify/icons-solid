import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hv_2w5b2m.css';
import '../../css/p/pv165b9hq.css';
import '../../css/s/saa0bxhgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hv_2w5b2m"/><path class="pv165b9hq"/><path class="saa0bxhgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-check"} {...others} />);
}

export default Component;
