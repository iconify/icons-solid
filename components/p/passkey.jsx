import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltn0mxcqy.css';
import '../../css/x/x6j_4zsqb.css';
import '../../css/w/wutjzvb8z.css';
import '../../css/l/loyu8obtu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ltn0mxcqy"/><path class="x6j_4zsqb"/><circle class="wutjzvb8z"/><path class="loyu8obtu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:passkey"} {...others} />);
}

export default Component;
