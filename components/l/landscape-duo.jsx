import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yfft8eb1b.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tlb574o9a.css';
import '../../css/s/shcfgnrru.css';
import '../../css/q/qpkwciblh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary yfft8eb1b"/><g class="dt0cm9dhy primary"><path class="tlb574o9a"/><path class="shcfgnrru"/><path class="qpkwciblh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:landscape-duo"} {...others} />);
}

export default Component;
