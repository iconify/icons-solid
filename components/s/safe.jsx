import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/to5qh4beu.css';
import '../../css/j/jyq1oebcv.css';
import '../../css/a/a3u1v1owe.css';
import '../../css/z/zphtckb1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="to5qh4beu"/><path class="jyq1oebcv"/><path class="a3u1v1owe"/><path class="zphtckb1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:safe"} {...others} />);
}

export default Component;
