import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/o/o-2l7-xcf.css';
import '../../css/t/txfeqhb9y.css';
import '../../css/h/heh45x37b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="o-2l7-xcf"/><path class="txfeqhb9y wm-a"/><path class="heh45x37b wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:copy-plus-solid"} {...others} />);
}

export default Component;
