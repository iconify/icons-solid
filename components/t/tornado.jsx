import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rdflsrjmm.css';
import '../../css/s/sntxpjb_d.css';
import '../../css/q/q01vpmb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rdflsrjmm"/><path class="sntxpjb_d wm-a"/><circle class="q01vpmb_g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tornado"} {...others} />);
}

export default Component;
