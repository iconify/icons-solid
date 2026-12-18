import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q6l6--7va.css';
import '../../css/f/f4uq7b6mj.css';
import '../../css/w/w4ej3cc4q.css';
import '../../css/a/ae-_kpgkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q6l6--7va"/><path class="f4uq7b6mj"/><path class="w4ej3cc4q"/><path class="ae-_kpgkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-lock"} {...others} />);
}

export default Component;
