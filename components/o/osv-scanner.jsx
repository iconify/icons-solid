import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ypp8rvd_o.css';
import '../../css/y/y9fxnc-sk.css';
import '../../css/q/qsa1mwkvw.css';
import '../../css/m/mz737w0my.css';

const viewBox = {"width":512,"height":512};
const content = `<circle class="ypp8rvd_o"/><path class="y9fxnc-sk"/><path class="qsa1mwkvw"/><path class="mz737w0my"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:osv-scanner"} {...others} />);
}

export default Component;
