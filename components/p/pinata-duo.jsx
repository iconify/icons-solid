import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zhh28qcte.css';
import '../../css/c/cmo83vbzh.css';
import '../../css/b/b9niqcb_h.css';
import '../../css/r/rk25ntxjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm-k zhh28qcte"/><path class="cmo83vbzh wm-a"/><path class="b9niqcb_h wm-k"/><circle class="rk25ntxjq wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pinata-duo"} {...others} />);
}

export default Component;
