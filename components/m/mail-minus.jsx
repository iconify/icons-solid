import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i19j2q5wu.css';
import '../../css/o/oy3ypab2r.css';
import '../../css/h/hmgi65bke.css';
import '../../css/p/pv-sp4btb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="i19j2q5wu"/><path class="oy3ypab2r"/><path class="hmgi65bke"/><path class="pv-sp4btb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mail-minus"} {...others} />);
}

export default Component;
