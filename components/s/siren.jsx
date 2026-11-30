import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/inawoz2io.css';
import '../../css/l/lqz84jkex.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/n/nljnm5bpr.css';
import '../../css/i/ii12zcbkj.css';
import '../../css/l/lbf_n_pox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="inawoz2io"/><path class="lqz84jkex"/><path class="asiyx6b6t"/><path class="nljnm5bpr"/><path class="ii12zcbkj"/><path class="lbf_n_pox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:siren"} {...others} />);
}

export default Component;
