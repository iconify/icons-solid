import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/t/tqrz16gia.css';
import '../../css/r/rkbupzb-q.css';
import '../../css/a/acnfsabbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="tqrz16gia"/><path class="rkbupzb-q"/><path class="acnfsabbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-lock"} {...others} />);
}

export default Component;
