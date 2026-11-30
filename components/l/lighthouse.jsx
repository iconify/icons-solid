import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rq5tq0hcd.css';
import '../../css/e/evkthpbji.css';
import '../../css/n/nni2hbnkt.css';
import '../../css/i/iom99obfu.css';
import '../../css/j/j41q5-bee.css';
import '../../css/p/p4v-mn-fj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rq5tq0hcd"/><path class="evkthpbji"/><path class="nni2hbnkt"/><path class="iom99obfu"/><path class="j41q5-bee"/><path class="p4v-mn-fj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lighthouse"} {...others} />);
}

export default Component;
