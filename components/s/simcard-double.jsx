import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/ebblcgitx.css';
import '../../css/r/rdt1pklpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ebblcgitx"/><path class="rdt1pklpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:simcard-double"} {...others} />);
}

export default Component;
