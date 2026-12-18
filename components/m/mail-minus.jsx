import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kpg_a8bqm.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/q/qt0suzb1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kpg_a8bqm"/><path class="pnsb4zi6b"/><path class="qt0suzb1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-minus"} {...others} />);
}

export default Component;
