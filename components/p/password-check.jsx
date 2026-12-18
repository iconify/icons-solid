import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/i/iksqd6jcb.css';
import '../../css/i/ifas3fw-h.css';
import '../../css/p/pmi11712j.css';
import '../../css/j/jknw0cb4g.css';
import '../../css/l/lwlza3h8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="iksqd6jcb"/><path class="ifas3fw-h"/><path class="pmi11712j"/><path class="jknw0cb4g"/><path class="lwlza3h8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:password-check"} {...others} />);
}

export default Component;
