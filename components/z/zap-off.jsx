import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hltj-cyoq.css';
import '../../css/h/hnx-hhbrk.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/k/kdxyuyb3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hltj-cyoq"/><path class="hnx-hhbrk"/><path class="sxs-rfblv"/><path class="kdxyuyb3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zap-off"} {...others} />);
}

export default Component;
