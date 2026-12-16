import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k76pph3gg.css';
import '../../css/w/wr7z79bsl.css';
import '../../css/k/kdnakx5kz.css';
import '../../css/f/f5-ery2yg.css';
import '../../css/f/fmkirgbjd.css';
import '../../css/r/re7owikkk.css';
import '../../css/d/di8ro-bci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k76pph3gg"/><path class="wr7z79bsl"/><path class="kdnakx5kz wm-a"/><path class="f5-ery2yg wm-a"/><path class="fmkirgbjd"/><path class="re7owikkk"/><path class="di8ro-bci wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cow-duo"} {...others} />);
}

export default Component;
