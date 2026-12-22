import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kafk7twqm.css';
import '../../css/m/moezd4b0v.css';
import '../../css/u/ujhvf_bnm.css';
import '../../css/y/y5-qk-62g.css';
import '../../css/p/p1lnqefqu.css';
import '../../css/i/i6xic0bqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kafk7twqm"/><path class="moezd4b0v"/><path class="ujhvf_bnm"/><path class="y5-qk-62g"/><path class="p1lnqefqu"/><path class="i6xic0bqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:locate-fixed"} {...others} />);
}

export default Component;
